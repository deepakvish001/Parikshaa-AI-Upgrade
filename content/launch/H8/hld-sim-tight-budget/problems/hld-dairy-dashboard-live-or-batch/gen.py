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


PERIODS = [0, 10, 60, 1440]  # minutes, by mode; 0 is live


def simulate(need, design):
    """The midnight runs, the live load and the cost of a day."""
    batch, live = design["batch_workers"], design["live_workers"]
    ends, work, events, runs = [], 0, 0, 0  # ends: (period, stale_min, worker-seconds until this run ends)
    late_slips = False
    for i, f in enumerate(need["features"]):
        period = PERIODS[design[f"f{i + 1}"]]
        if period == 0:
            events += f["events"]
            late_slips = late_slips or f["exact"] == 1
            continue
        work += f["scan_s"]
        ends.append((period, f["stale_min"], work))
        runs += 1440 // period * f["run_price"]
    cost = batch * need["batch_price"] + live * need["live_price"] + runs
    if len(ends) < 5:
        cost += need["stream_price"]
    return {"ends": ends, "work": work, "events": events, "late_slips": late_slips, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {**{f"f{i}": (0, 3) for i in range(1, 6)}, "batch_workers": (0, 200), "live_workers": (0, 200)}
    if bad_design(design, limits):
        return [("design", False)]
    m, batch = simulate(need, design), design["batch_workers"]
    shortest = min((period for period, _, _ in m["ends"]), default=0)
    some = batch > 0 or not m["ends"]
    # a run ends after work / batch seconds: both sides are multiplied by batch, so all numbers stay whole
    return [
        ("fresh", some and all(work <= (stale - period) * 60 * batch for period, stale, work in m["ends"])),
        ("done", some and m["work"] <= shortest * 60 * batch),
        ("live", m["events"] * 100 <= 70 * design["live_workers"] * need["worker_eps"]),
        ("exact", not m["late_slips"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def grow(need, design, name, wanted):
    """The fewest of one kind of workers with which the needs named in `wanted` hold (halving a range)."""
    low, high = 0, 200
    def fine(count):
        held = dict(report(need, {**design, name: count}))
        return all(held[w] for w in wanted)
    if not fine(high):
        return None
    while low < high:
        mid = (low + high) // 2
        low, high = (low, mid) if fine(mid) else (mid + 1, high)
    return low


def cheapest(need):
    best = None
    for code in range(1024):
        modes = [code >> 2 * i & 3 for i in range(5)]
        if any(m == 0 and f["exact"] or m and PERIODS[m] >= f["stale_min"] for m, f in zip(modes, need["features"])):
            continue
        design = {**{f"f{i + 1}": m for i, m in enumerate(modes)}, "batch_workers": 0, "live_workers": 0}
        if best is not None and simulate(need, design)["cost"] >= best:
            continue
        for name, wanted in (("batch_workers", ("fresh", "done")), ("live_workers", ("live",))):
            design[name] = grow(need, design, name, wanted)
            if design[name] is None:
                break
        else:
            cost = simulate(need, design)["cost"]
            best = cost if best is None else min(best, cost)
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    scale = 1 if small else rng.randint(4, 20)
    features = []
    for what in ("tank", "milk", "truck", "quality", "pay"):
        stale = {"tank": rng.choice([2, 5, 12, 15]), "milk": rng.choice([15, 20, 30, 70]), "truck": rng.choice([12, 20, 75, 90]),
                 "quality": rng.choice([65, 90, 240, 1500]), "pay": rng.choice([1445, 1460, 1500, 2880])}[what]
        features.append({
            "events": scale * (rng.randint(100, 1500) if what != "quality" else rng.randint(20, 300)),
            "scan_s": scale * rng.choice([60, 120, 300, 600, 900, 1500]),
            "run_price": rng.randint(1, 4) if small else rng.randint(1, 30),
            "stale_min": stale,
            "exact": 1 if what == "pay" or rng.random() < 0.06 else 0,
        })
    if kind == "shuffled":
        rng.shuffle(features)
    need = {
        "features": features, "worker_eps": rng.choice([500, 1000, 2000]),
        "batch_price": rng.randint(150, 400) if small else rng.randint(100, 500),
        "live_price": rng.randint(200, 600),
        "stream_price": rng.randint(50, 500) if small else rng.randint(300, 6000), "budget": 1,
    }
    if kind == "dear":
        need["stream_price"] *= 2
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.85:
            continue
        need["budget"] = 1200 if small else 1000000
    else:
        need["budget"] = low - 1 if rng.random() < 0.12 else low + low * rng.choice([0, 0, 2, 5]) // 100
    if small and (need["budget"] // need["batch_price"] + 1) * (need["budget"] // need["live_price"] + 1) > 24:
        continue
    print(json.dumps(need))
    made += 1
