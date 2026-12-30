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
    """What one machine does with its scans, what a power cut takes, the room and the cost. Exact numbers."""
    machines, batch = design["machines"], design["batch"]
    left, us = need["zips"][design["zip"]]
    work = batch * (need["scan_us"] + us) + need["batch_us"]  # microseconds for one batch
    load, room = need["scans"] * work, machines * batch * 10**6
    fresh_us = None  # the machine cannot keep up
    if load < room:
        fill = Fraction((batch - 1) * machines * 10**6, need["scans"])
        fresh_us = fill + Fraction(work * room, room - load)
    return {
        "fresh_us": fresh_us,
        "lost": machines * (batch - 1),
        "has_gb": machines * design["disks"] * need["disk_gb"],
        "needs_gb": Fraction(need["total_gb"] * left, 100),
        "cost": machines * (need["machine_price"] + design["disks"] * need["disk_price"]),
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"machines": (1, 100), "disks": (1, 12), "batch": (1, 200), "zip": (0, len(need["zips"]) - 1)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("fresh", m["fresh_us"] is not None and m["fresh_us"] <= need["limit_ms"] * 1000),
        ("power_cut", m["lost"] <= need["lose"]),
        ("room", m["has_gb"] >= m["needs_gb"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    """All pairs of zip and machines by their price, the cheapest first; the first with a batch that holds."""
    pairs = []
    for zipped, (left, us) in enumerate(need["zips"]):
        for machines in range(1, 101):
            for disks in range(1, 13):
                if machines * disks * need["disk_gb"] * 100 >= need["total_gb"] * left:
                    pairs.append((machines * (need["machine_price"] + disks * need["disk_price"]), machines, us))
                    break
    for cost, machines, us in sorted(pairs):
        for batch in range(1, 201):
            if machines * (batch - 1) > need["lose"]:
                break
            work = batch * (need["scan_us"] + us) + need["batch_us"]
            spare = machines * batch * 10**6 - need["scans"] * work
            if spare <= 0:
                continue
            time_left = need["limit_ms"] * 1000 * need["scans"] - (batch - 1) * machines * 10**6
            if work * machines * batch * 10**6 * need["scans"] <= time_left * spare:
                return cost
    return None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    zips, left, us = [[100, 0]], 100, 0
    for _ in range(rng.randint(1, 2) if small else rng.randint(2, 4)):
        left, us = left * rng.randint(50, 80) // 100, us * 2 + rng.randint(10, 120)
        zips.append([left, us])
    need = {
        "scans": rng.randint(200, 3000) if small else rng.randint(3000, 30000),
        "scan_us": rng.randint(100, 800), "batch_us": rng.choice([2000, 5000, 8000, 12000]),
        "zips": zips, "limit_ms": rng.choice([20, 30, 50, 80, 120]), "lose": 0,
        "total_gb": rng.randint(500, 20000) if small else rng.randint(5000, 200000),
        "disk_gb": rng.choice([500, 1000, 2000]) if small else rng.choice([1000, 2000, 4000]),
        "machine_price": rng.randint(60, 200), "disk_price": rng.randint(5, 60), "budget": 1,
    }
    if kind == "disks":
        need["disk_price"] = rng.randint(50, 150)
        need["machine_price"] = rng.randint(40, 100)
        need["scan_us"] = rng.randint(50, 300)
    if kind == "work":
        need["scan_us"] = rng.randint(600, 1500)
        need["total_gb"] = max(1, need["total_gb"] // 5)
    need["lose"] = need["scans"] * rng.choice([5, 10, 20, 40]) // 1000
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.9:
            continue
        need["budget"] = 800 if small else 10000
    else:
        need["budget"] = low - 1 if rng.random() < 0.13 else low + low * rng.choice([0, 0, 2, 4]) // 100
    if need["budget"] // need["machine_price"] > (8 if small else 60):
        continue
    print(json.dumps(need))
    made += 1
