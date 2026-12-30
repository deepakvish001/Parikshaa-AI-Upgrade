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
    """The pipeline on a normal day, and while it clears the pile. Exact fractions."""
    p, w, b, c, n = (design[k] for k in ("partitions", "workers", "batch", "checkers", "nodes"))
    r = Fraction(need["sensors"], need["every_s"])
    batch_ms = need["call_ms"] + b * need["row_ms"]
    batches = Fraction(1000 * w, batch_ms)  # a second, when no worker pauses
    seen = Fraction(1) if c else b * w / r + Fraction(batch_ms, 1000)
    return {
        "part_busy": r / (p * need["part_rps"]),
        "alert_s": seen + need["sms_s"],
        "check_busy": r / (c * need["check_rps"]) if c else 0,
        "written": batches * b * need["catch_s"],
        "to_write": r * (need["away_s"] + need["catch_s"]),
        "write_busy": batches / (n * need["node_writes"]),
        "disk_busy": r * 86400 * need["keep_days"] * 200 / (n * need["node_gb"] * 10**9),
        "cost": p * need["part_price"] + (w + c) * need["worker_price"] + n * need["node_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"partitions": (1, 200), "workers": (1, 200), "batch": (1, 500), "checkers": (0, 200), "nodes": (1, 100)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("queue", m["part_busy"] <= 1 and design["partitions"] >= max(design["workers"], design["checkers"])),
        ("alerts", m["alert_s"] <= 10 and m["check_busy"] <= 1),
        ("catch_up", m["written"] >= m["to_write"]),
        ("store", m["write_busy"] <= 1 and m["disk_busy"] <= 1),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    r = Fraction(need["sensors"], need["every_s"])
    costs, checkers = [], 1
    while r > checkers * need["check_rps"]:
        checkers += 1
    gb = r * 86400 * need["keep_days"] * 200 / 10**9
    for batch in range(1, 501):
        ms = need["call_ms"] + batch * need["row_ms"]
        w = -(-(r * (need["away_s"] + need["catch_s"]) * ms) // (1000 * batch * need["catch_s"]))
        n = max(-(-gb // need["node_gb"]), -(-1000 * w // (ms * need["node_writes"])))
        for c in (0, checkers):
            p = max(w, c, -(-r // need["part_rps"]))
            wait = 1000 if c else batch * w * 1000 / r + ms
            if wait + 1000 * need["sms_s"] <= 10000 and p <= 200 and n <= 100:
                costs.append(p * need["part_price"] + (w + c) * need["worker_price"] + n * need["node_price"])
    return min(costs) if costs else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    way = rng.choice(["slow", "quick", "disk", "plain"]) if kind == "mix" else kind
    every = rng.choice([5, 10, 20, 30, 60])
    rate = rng.randint(10, 90) if small else rng.randint(150, 1500)
    row_ms = rng.choice([4, 8, 15]) if small else rng.choice([1, 2, 3])
    need = {
        "sensors": min(100000, rate * every + rng.randint(0, every - 1)),
        "every_s": every,
        "part_rps": rng.choice([20, 40, 80] if small else [200, 500, 1000]),
        "call_ms": rng.choice([400, 700, 1000]) if way == "slow" else rng.choice([100, 200, 400]),
        "row_ms": row_ms,
        "check_rps": rng.choice([20, 50, 100] if small else [100, 300, 1000]),
        "sms_s": rng.randint(5, 8) if way == "quick" else rng.randint(1, 5),
        "away_s": rng.choice([300, 600, 1200, 1800]),
        "catch_s": rng.choice([600, 900, 1800, 3600]),
        "node_writes": rng.choice([2, 4, 8] if small else [5, 10, 25]),
        "node_gb": rng.choice([20, 50] if small else [500, 1000]),
        "keep_days": rng.randint(60, 200) if way == "disk" else rng.randint(5, 60),
        "part_price": rng.randint(2, 15),
        "worker_price": rng.randint(15, 60),
        "node_price": rng.randint(30, 120),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None or (small and low > 7 * need["worker_price"]):
        continue
    if rng.random() < 0.03:
        need["sms_s"], need["budget"] = 10, int(low) * 2
    else:
        none = rng.random() < 0.14
        need["budget"] = int(low) - rng.randint(1, 3) if none else int(low) + int(low) * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
