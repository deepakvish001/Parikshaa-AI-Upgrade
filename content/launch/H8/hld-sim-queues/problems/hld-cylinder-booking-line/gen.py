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
    """One day on the phone: callers refused, the longest wait of a caller who joined, and the price."""
    can = design["workers"] * need["per_worker"]
    waiting = refused = wait = 0
    for calls in need["calls"]:
        joined = min(calls, design["queue_limit"] - waiting)
        refused += calls - joined
        waiting += joined
        if waiting:
            wait = max(wait, (waiting - 1) // can)  # the last caller in the queue
        waiting -= min(waiting, can)
    cost = design["workers"] * need["worker_price"] + design["queue_limit"] * need["line_price"]
    return {"refused": refused, "wait": wait, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"workers": (1, 100), "queue_limit": (1, 500)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("refused", m["refused"] * 100 <= need["max_refused"] * sum(need["calls"])),
        ("wait", m["wait"] <= need["limit"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    best, total = None, sum(need["calls"])
    for workers in range(1, 101):
        low, high = 1, 501
        while low < high:
            middle = (low + high) // 2
            if simulate(need, {"workers": workers, "queue_limit": middle})["refused"] * 100 <= need["max_refused"] * total:
                high = middle
            else:
                low = middle + 1
        if low < 501:
            m = simulate(need, {"workers": workers, "queue_limit": low})
            if m["wait"] <= need["limit"] and (best is None or m["cost"] < best):
                best = m["cost"]
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    minutes = rng.randint(5, 12) if small else rng.randint(40, 60)
    per = rng.randint(1, 3) if small else rng.randint(1, 5)
    calm = rng.randint(1, 5) if small else rng.randint(10, 60)
    calls = [rng.randint(0, calm) for _ in range(minutes)]
    for _ in range(rng.randint(1, 2) if small else rng.randint(1, 4)):
        at, top = rng.randrange(minutes), rng.randint(4, 20) if small else rng.randint(40, 300)
        for x in range(at, min(minutes, at + rng.randint(1, 3 if small else 8))):
            calls[x] += rng.randint(top // 2, top)
    dear = kind == "dear" or rng.random() < 0.4
    need = {
        "calls": calls,
        "per_worker": per,
        "limit": rng.randint(0, 3) if small else rng.randint(0, 8),
        "max_refused": rng.choice([0, 5, 10, 20, 30]) if small else rng.choice([0, 1, 2, 5, 10, 25]),
        "worker_price": rng.randint(20, 60) if small else rng.randint(150, 600),
        "line_price": (rng.randint(15, 40) if dear else rng.randint(3, 10)) if small else (rng.randint(40, 150) if dear else rng.randint(4, 30)),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.8:
            continue
        need["budget"] = 100000
    else:
        none = rng.random() < 0.15 and low > 1
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 1, 3]) // 100
    print(json.dumps(need))
    made += 1
