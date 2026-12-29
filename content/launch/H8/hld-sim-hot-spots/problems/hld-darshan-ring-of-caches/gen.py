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


from bisect import bisect_left


def spot(x):
    """The place of number x on the ring, 0 to 10006."""
    return (x * x * 31 + x * 97 + 13) % 10007


def loads(need, design, down=None):
    """The reads a second of every node, with node `down` out of the ring."""
    ring = {}
    for node in range(design["nodes"]):
        if node != down:
            for point in range(design["points"]):
                ring.setdefault(spot((node + 1) * 1009 + point * 97), node)  # the smaller node came first
    places = sorted(ring)
    load = [0] * design["nodes"]
    refresh = -(-need["apps"] // need["ttl_s"])  # reads a second of an item in the local layer
    for rank, (item, rps) in enumerate(need["items"]):
        at = bisect_left(places, spot(item)) % len(places)
        load[ring[places[at]]] += min(rps, refresh) if rank < design["local"] else rps
    return load


def simulate(need, design):
    """The busiest node on a normal evening, and the busiest one after the worst single failure."""
    nodes = design["nodes"]
    worst = None  # with one node, nobody is left
    if nodes > 1:
        worst = max(max(loads(need, design, down)) for down in range(nodes))
    return {
        "busiest": max(loads(need, design)),
        "worst": worst,
        "table": nodes * design["points"],
        "cost": nodes * need["node_price"] + need["apps"] * design["local"] * need["local_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"nodes": (1, 12), "points": (1, 40), "local": (0, 20)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("load", m["busiest"] * 100 <= 70 * need["node_rps"]),
        ("one_down", m["worst"] is not None and m["worst"] * 100 <= 95 * need["node_rps"]),
        ("table", m["table"] <= need["max_points"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    best = None
    price = need["apps"] * need["local_price"]
    for nodes in range(2, 13):
        for points in range(1, min(40, need["max_points"] // nodes) + 1):
            local = 0
            # From no local layer upwards: the first that holds is the cheapest for these nodes and points.
            while local <= min(20, len(need["items"])):
                cost = nodes * need["node_price"] + local * price
                if best is not None and cost >= best:
                    break
                design = {"nodes": nodes, "points": points, "local": local}
                if max(loads(need, design)) * 100 <= 70 * need["node_rps"]:
                    if all(ok for _, ok in report({**need, "budget": 10**9}, design)):
                        best = cost
                        break
                local += 1
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made, nones = 0, 0
while made < t:
    small = size == "small"
    count = rng.randint(4, 10) if small else rng.randint(20, 40)
    node_rps = rng.choice([1000, 2000, 4000]) if small else rng.choice([4000, 10000, 20000])
    top = node_rps * (rng.randint(60, 300) if kind != "even" else rng.randint(20, 55)) // 100
    steep = rng.choice([1, 2, 4]) if kind != "even" else rng.choice([0, 0, 1])
    rows = sorted((max(1, top * rng.randint(70, 100) // (100 + i * 50 * steep)) for i in range(count)), reverse=True)
    apps = rng.randint(4, 30) if small else rng.randint(20, 200)
    need = {
        "items": [[a, b] for a, b in zip(rng.sample(range(1, 10000), count), rows)],
        "apps": apps,
        "ttl_s": rng.choice([1, 2, 5, 10]),
        "node_rps": node_rps,
        "max_points": rng.choice([8, 12, 20, 30]) if small else rng.choice([24, 40, 80, 120]),
        "node_price": rng.randint(60, 200),
        "local_price": (rng.randint(8, 25) if kind == "even" else rng.randint(1, 6)) if small else 1,
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if nones >= max(1, t // 6) or rng.random() < 0.7:
            continue
        nones += 1
        need["budget"] = 4000
    else:
        if small and low > 7 * need["node_price"]:
            continue
        cut = rng.random() < 0.1
        need["budget"] = low - 1 if cut else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
