import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json


from fractions import Fraction


def bad_design(design, limits):
    """Why this is no design at all, or None: every name of `limits` with a whole number in its range, and no other name."""
    if not isinstance(design, dict) or set(design) != set(limits):
        return "a design has exactly these names: " + ", ".join(limits)
    for name, (low, high) in limits.items():
        if type(design[name]) is not int or not low <= design[name] <= high:
            return f"{name} is a whole number from {low} to {high}"
    return None


def simulate(need, design):
    """How busy each region is, the time of a visit of each group (None: not served) and the cost."""
    servers, sent = [design["north"], design["south"]], [design["group_1"], design["group_2"], design["group_3"]]
    a_visit = need["calls"] + (0 if design["cdn"] else need["files"])
    busy = []
    for region in (0, 1):
        load = sum(g["visits"] * a_visit for g, r in zip(need["groups"], sent) if r == region)
        room = servers[region] * need["server_rps"]
        busy.append(Fraction(load, room) if room else Fraction(1 if load else 0))
    times = []
    for g, region in zip(need["groups"], sent):
        if busy[region] >= 1:
            times.append(None)
            continue
        trip = g["south"] if region else g["north"]
        ms = need["file_trips"] * (g["edge"] if design["cdn"] else trip) + need["call_trips"] * trip
        ms += need["work_ms"] / (1 - busy[region])
        if region != design["home"]:
            ms += need["home_trips"] * need["between_ms"]
        times.append(ms)
    opened = sum(1 for region in (0, 1) if servers[region] or design["home"] == region)
    cost = sum(servers) * need["server_price"] + opened * need["region_price"] + design["cdn"] * need["cdn_price"]
    return {"busy": busy, "times": times, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"home": (0, 1), "cdn": (0, 1), "north": (0, 100), "south": (0, 100)}
    limits.update({"group_1": (0, 1), "group_2": (0, 1), "group_3": (0, 1)})
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    held = [ms is not None and ms <= g["limit_ms"] for ms, g in zip(m["times"], need["groups"])]
    return [
        ("group_1", held[0]),
        ("group_2", held[1]),
        ("group_3", held[2]),
        ("busy", max(m["busy"]) <= Fraction(70, 100)),
        ("cost", m["cost"] <= need["budget"]),
    ]


def fewest(need, design, region, name):
    """The fewest servers with which a region's groups and its busy hold, by halving the range."""
    mine = [i for i in range(3) if design[f"group_{i + 1}"] == region]
    if not mine:
        return 0
    def fine(count):
        m = simulate(need, {**design, name: count})
        times = [(m["times"][i], need["groups"][i]["limit_ms"]) for i in mine]
        return m["busy"][region] <= Fraction(70, 100) and all(ms is not None and ms <= limit for ms, limit in times)
    low, high = 1, 100
    if not fine(high):
        return None
    while low < high:
        mid = (low + high) // 2
        low, high = (low, mid) if fine(mid) else (mid + 1, high)
    return low


def cheapest(need):
    low = None
    for bits in range(32):
        home, cdn, a, b, c = [bits >> k & 1 for k in range(5)]
        design = {"home": home, "cdn": cdn, "north": 0, "south": 0, "group_1": a, "group_2": b, "group_3": c}
        for region, name in enumerate(("north", "south")):
            design[name] = fewest(need, design, region, name)
            if design[name] is None:
                break
        else:
            cost = simulate(need, design)["cost"]
            low = cost if low is None else min(low, cost)
    return low


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    between = rng.randint(30, 60)
    flip = rng.random() < 0.5
    groups = []
    for place in ("near", "far", rng.choice(["far", "both", "near", "hills"])):
        near, far = rng.randint(5, 20), between + rng.randint(5, 25)
        if place == "both":
            near, far = rng.randint(30, 45), rng.randint(30, 45)
        if place == "hills":
            near, far = rng.randint(50, 80), rng.randint(90, 130)
        if place == "far":
            near, far = far, near
        if flip:
            near, far = far, near
        groups.append({"visits": rng.randint(5, 60) if small else rng.randint(50, 900), "limit_ms": 0,
                       "north": near, "south": far, "edge": rng.randint(4, 25)})
    rng.shuffle(groups)
    need = {
        "groups": groups, "calls": rng.randint(2, 6), "files": rng.randint(4, 20),
        "server_rps": rng.choice([200, 300, 500] if small else [500, 1000, 2000]), "work_ms": rng.choice([15, 20, 30, 40]),
        "file_trips": rng.randint(2, 4), "call_trips": rng.randint(1, 3), "home_trips": rng.randint(1, 3), "between_ms": between,
        "server_price": rng.randint(25, 60) if small else rng.randint(10, 60),
        "region_price": rng.randint(20, 120) if small else rng.randint(50, 500),
        "cdn_price": rng.randint(20, 120) if small else rng.randint(50, 700), "budget": 1,
    }
    if kind in ("region", "both") or kind == "mix" and rng.random() < 0.5:  # many calls and few files: a CDN helps little
        need["files"], need["calls"] = rng.randint(1, 4), rng.randint(5, 12)
        need["file_trips"], need["call_trips"] = 1, rng.randint(3, 5)
        need["home_trips"] = rng.randint(1, 2)
    # each limit is set from a design picked at random, so that every shape is the right one somewhere
    shape = rng.randint(1, 3) if kind == "mix" else {"cdn": 1, "region": 2, "both": 3}[kind]
    cdn, two = shape & 1, shape >> 1
    home = rng.randint(0, 1)
    for g in groups:
        ways = []
        for r in ((0, 1) if two else (home,)):
            trip = g["south"] if r else g["north"]
            ways.append((need["call_trips"] * trip + need["file_trips"] * (g["edge"] if cdn else trip)
                         + (0 if r == home else need["home_trips"] * between)))
        g["limit_ms"] = min(ways) + need["work_ms"] * rng.choice([12, 15, 20, 30, 45]) // 10 + rng.choice([0, 5, 20, 60])
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.9:
            continue
        need["budget"] = 300 if small else 100000
    else:
        need["budget"] = low - 1 if rng.random() < 0.15 else low + low * rng.choice([0, 0, 2, 5]) // 100
    if small and need["budget"] // need["server_price"] > 14:
        continue
    print(json.dumps(need))
    made += 1
