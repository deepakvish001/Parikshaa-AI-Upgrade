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


from collections import deque


def simulate(need, design):
    """The whole morning with this design: the slowest urgent report, the slowest piece, and the price."""
    lone, free, size = design["urgent_only"], design["shared"], design["piece"]
    whole, rest = divmod(need["bulk_work"], size)
    pieces = [size] * whole + [rest] * (rest > 0)
    urgent, bulk = deque(), deque()  # minutes of arrival; (minute of arrival, length)
    back = {}  # minute: shared workers who are free again then
    slow_urgent = slow_bulk = minute = 0
    while minute < len(need["arrivals"]) or urgent or bulk:
        free += back.pop(minute, 0)
        if minute < len(need["arrivals"]):
            reports, bundles = need["arrivals"][minute]
            urgent.extend([minute] * reports)
            bulk.extend([(minute, length) for length in pieces] * bundles)
        taken = min(len(urgent), lone + free)
        for _ in range(taken):
            slow_urgent = max(slow_urgent, minute + 1 - urgent.popleft())
        helping = max(0, taken - lone)  # shared workers on urgent reports
        free -= helping
        back[minute + 1] = back.get(minute + 1, 0) + helping
        while free and bulk:
            came, length = bulk.popleft()
            done = minute + need["open_time"] + length
            free -= 1
            back[done] = back.get(done, 0) + 1
            slow_bulk = max(slow_bulk, done - came)
        minute += 1
    cost = design["urgent_only"] * need["urgent_price"] + design["shared"] * need["shared_price"]
    return {"urgent": slow_urgent, "bulk": slow_bulk, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"urgent_only": (0, 30), "shared": (1, 30), "piece": (1, 30)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("urgent", m["urgent"] <= need["urgent_limit"]),
        ("bulk", m["bulk"] <= need["bulk_limit"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    rows, work = need["arrivals"], need["bulk_work"]
    hands = 0
    for a in range(len(rows)):
        total = 0
        for b in range(a, len(rows)):
            total += rows[b][0]
            hands = max(hands, -(-total // (b - a + need["urgent_limit"])))
    busy = [m for m, row in enumerate(rows) if row[1]]
    time = busy[-1] - busy[0] + need["bulk_limit"] if busy else 1
    bundles = sum(row[1] for row in rows)
    pairs = sorted((u * need["urgent_price"] + s * need["shared_price"], u, s) for u in range(31) for s in range(1, 31) if u + s >= hands)
    for cost, lone, shared in pairs:
        if cost > 2000:
            break
        for piece in range(work, 0, -1):
            if shared * time < bundles * (work - (-work // piece) * need["open_time"]):
                break
            m = simulate(need, {"urgent_only": lone, "shared": shared, "piece": piece})
            if m["urgent"] <= need["urgent_limit"] and m["bulk"] <= need["bulk_limit"]:
                return cost
    return None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    minutes = rng.randint(5, 12) if small else rng.randint(30, 40)
    top = rng.randint(1, 3) if small else rng.randint(2, 6)
    often = rng.randint(15, 45) if small else rng.randint(15, 60)
    rows = []
    for m in range(minutes):
        reports = rng.randint(0, top) if rng.random() < 0.7 else 0
        rows.append([reports, (rng.randint(1, 2) if not small else 1) if rng.random() * 100 < often else 0])
    if not small and rng.random() < 0.5:
        rows[rng.randrange(minutes)][0] = rng.randint(top, 14)
    work = rng.randint(2, 7) if small else rng.randint(4, 12)
    shared_price = rng.randint(10, 30)
    need = {
        "arrivals": rows,
        "bulk_work": work,
        "open_time": rng.randint(1, 2) if small else rng.randint(1, 3),
        "urgent_limit": rng.randint(1, 3) if small else rng.randint(1, 5),
        "bulk_limit": rng.randint(work + 1, work + 9) if small else rng.randint(work + 2, 45),
        "urgent_price": max(1, shared_price * (rng.randint(80, 130) if kind == "alike" else rng.randint(35, 100)) // 100),
        "shared_price": shared_price,
        "budget": 1,
    }
    low = cheapest(need)
    if low is None or low > (170 if small else 700):
        if low is not None or rng.random() < 0.8:
            continue
        need["budget"] = 150 if small else 600
    else:
        none = rng.random() < 0.15 and low > 1
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 0, 3]) // 100
    print(json.dumps(need))
    made += 1
