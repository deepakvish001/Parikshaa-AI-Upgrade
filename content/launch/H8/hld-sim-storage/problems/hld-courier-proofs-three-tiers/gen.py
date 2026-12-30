import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from itertools import accumulate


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
    """One normal day: which age lies where, who reads it, and the bill of a month."""
    days, reads = [0, 0, 0], [0, 0, 0]
    for age in range(need["keep_days"]):
        if age < design["hot_days"]:
            tier = 0
        elif age < design["hot_days"] + design["warm_days"]:
            tier = 1
        else:
            tier = 2
        days[tier] += 1
        reads[tier] += [count for start, count in need["reads"] if start <= age][-1]
    billed = [days[0], max(days[1], need["warm_min"]) if days[1] else 0, days[2]]
    storage = sum(need["gb_day"] * d * p for d, p in zip(billed, need["price"]))
    fees = 30 * sum(r * f for r, f in zip(reads, need["fee"]))
    return {
        "hot_gb": need["gb_day"] * days[0],
        "hot_share": Fraction(reads[0], sum(reads)),
        "mean_ms": Fraction(sum(r * ms for r, ms in zip(reads, need["read_ms"])), sum(reads)),
        "cost": storage + fees,
    }


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"hot_days": (0, 180), "warm_days": (0, 180)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("room", m["hot_gb"] <= need["hot_room"]),
        ("hot_reads", m["hot_share"] >= Fraction(need["hot_percent"], 100)),
        ("read_time", m["mean_ms"] <= need["limit_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    """The least bill that holds everything but the budget, from running totals of reads."""
    keep, rows = need["keep_days"], need["reads"] + [[need["keep_days"], 0]]
    daily = [c for (a, c), (b, _) in zip(rows, rows[1:]) for _ in range(b - a)]
    upto = [0, *accumulate(daily)]
    (h_ms, w_ms, c_ms), (h_p, w_p, c_p), (h_f, w_f, c_f) = need["read_ms"], need["price"], need["fee"]
    best = None
    for h in range(keep + 1):
        if h * need["gb_day"] > need["hot_room"] or 100 * upto[h] < need["hot_percent"] * upto[-1]:
            continue
        for end in range(h, keep + 1):
            w_r, c_r = upto[end] - upto[h], upto[-1] - upto[end]
            if upto[h] * h_ms + w_r * w_ms + c_r * c_ms <= need["limit_ms"] * upto[-1]:
                stay = 0 if end == h else max(end - h, need["warm_min"])
                bill = need["gb_day"] * (h * h_p + stay * w_p + (keep - end) * c_p) + 30 * (upto[h] * h_f + w_r * w_f + c_r * c_f)
                best = bill if best is None else min(best, bill)
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    keep = rng.randint(6, 24) if small else rng.randint(60, 180)
    gb = rng.randint(1, 9) if small else rng.randint(20, 400)
    ages = [0] + sorted(rng.sample(range(1, keep), rng.randint(2, 4) if small else rng.randint(3, 7)))
    count, reads = rng.randint(200, 900) * (1 if small else gb), []
    for age in ages:
        reads.append([age, max(1, count)])
        # reads fall with age; now and then a wave of late claims brings them up once more
        count = count * rng.randint(110, 160) // 100 if rng.random() < 0.12 and age else count * rng.randint(5, 45) // 100
    hot_price, cold_price = rng.randint(180, 400), rng.randint(10, 60)
    need = {
        "gb_day": gb,
        "keep_days": keep,
        "reads": reads,
        "hot_room": gb * rng.randint(keep // 6 + 1, keep) + rng.randint(0, gb - 1),
        "hot_percent": rng.randint(40, 95) if kind != "late" else rng.randint(0, 60),
        "read_ms": [rng.randint(5, 30), rng.randint(40, 200), rng.randint(1000, 9000)],
        "limit_ms": rng.choice([40, 80, 150, 400, 1000]),
        "price": [hot_price, rng.randint(cold_price + 10, hot_price - 30), cold_price],
        "fee": [0, rng.randint(0, 3), rng.randint(3, 20)],
        "warm_min": rng.randint(0, keep // 3) if kind != "bill" else rng.randint(keep // 3, keep),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.85:
            continue
        need["budget"] = 10**10
    else:
        none = rng.random() < 0.1
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 1, 3]) // 100
    print(json.dumps(need))
    made += 1
