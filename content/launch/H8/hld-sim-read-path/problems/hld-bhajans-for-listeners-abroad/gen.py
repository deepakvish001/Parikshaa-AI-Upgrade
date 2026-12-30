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
    """One second of the archive at its peak. The numbers are exact fractions."""
    cost, at_origin, parts = Fraction(design["servers"] * need["server_price"]), Fraction(0), []
    for name in ("near", "far"):
        region, share = need[name], Fraction(design[name + "_cdn"], 10)
        go_on = 1 - share * need["hit_percent"] / 100  # the part of the requests that reaches the origin
        at_origin += region["rps"] * go_on
        cost += region["rps"] * share * region["cdn_price"] / 1000
        parts.append((region, share, go_on))
    busy = at_origin / (design["servers"] * need["server_rps"])
    times = [None, None]  # the origin cannot keep up
    if busy < 1:
        wait = need["serve_ms"] / (1 - busy)
        times = [share * region["edge_ms"] + go_on * (region["origin_ms"] + wait) for region, share, go_on in parts]
    return {"at_origin": at_origin, "busy": busy, "near_ms": times[0], "far_ms": times[1], "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"near_cdn": (0, 10), "far_cdn": (0, 10), "servers": (1, 200)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("origin", m["busy"] <= Fraction(70, 100)),
        ("near_time", m["near_ms"] is not None and m["near_ms"] <= need["near_limit_ms"]),
        ("far_time", m["far_ms"] is not None and m["far_ms"] <= need["far_limit_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    low, base = None, {**need, "budget": 10**9}
    for near in range(11):
        servers = 200
        for far in range(11):  # a larger share never needs more servers
            design = {"near_cdn": near, "far_cdn": far, "servers": servers}
            if not all(ok for _, ok in report(base, design)):
                continue
            step = 64
            while step:
                fewer = {**design, "servers": servers - step}
                if servers > step and all(ok for _, ok in report(base, fewer)):
                    servers -= step
                else:
                    step //= 2
            cost = simulate(need, {**design, "servers": servers})["cost"]
            low = cost if low is None else min(low, cost)
    return low


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    server_rps = rng.choice([200, 300, 500] if small else [500, 1000, 2000])
    server_price = rng.randint(30, 80)
    # what 1000 requests a second cost in servers: the CDN is sold around this price
    fair = 1000 * server_price * 10 // (7 * server_rps)
    near = {"rps": rng.randint(300, 1500) if small else rng.randint(4000, 20000), "origin_ms": rng.randint(20, 80), "edge_ms": rng.randint(5, 15)}
    far = {"rps": rng.randint(50, 500) if small else rng.randint(500, 8000), "origin_ms": rng.randint(150, 350), "edge_ms": rng.randint(15, 40)}
    near["cdn_price"] = max(1, min(1000, fair * rng.randint(60, 150) // 100))
    far["cdn_price"] = max(1, min(1000, fair * rng.randint(100, 400) // 100))
    hit, serve = rng.randint(70, 97), rng.choice([10, 20, 30, 50])
    share, slow = rng.randint(1, 10), rng.randint(110, 260)
    direct, edge = far["origin_ms"] + serve * slow // 100, far["edge_ms"]
    limit = direct - share * (hit * direct // 100 - edge) // 10
    if kind == "far" and rng.random() < 0.3:
        limit = limit * 9 // 10
    need = {
        "near": near,
        "far": far,
        "hit_percent": hit,
        "server_rps": server_rps,
        "serve_ms": serve,
        "near_limit_ms": near["origin_ms"] + serve * rng.randint(60 if kind == "near" else 115, 200 if kind == "near" else 330) // 100,
        "far_limit_ms": max(1, limit),
        "server_price": server_price,
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.6:
            continue
        need["budget"] = 1000
    else:
        whole = -(-low // 1)
        none = rng.random() < 0.1 and whole > 1
        need["budget"] = whole - 1 if none else max(whole, int(low * rng.choice([100, 100, 102, 104])) // 100)
    print(json.dumps(need))
    made += 1
