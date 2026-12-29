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
    """Both hours with this design. Every value is an exact fraction."""
    timeout, tries, workers = design["timeout_s"], design["tries"], design["workers"]
    hours = {}
    for hour, rows in need["answers"].items():
        fail = 1 - Fraction(sum(percent for seconds, percent in rows if seconds <= timeout), 100)
        held = fail * timeout + Fraction(sum(s * percent for s, percent in rows if s <= timeout), 100)
        calls = sum(fail ** i for i in range(tries))  # the mean number of tries of one renewal
        hours[hour] = {
            "success": 1 - fail ** tries,
            "office": need["renewals"] * calls,
            "busy": need["renewals"] * calls * held,
        }
    return {"hours": hours, "wait": tries * timeout, "cost": workers * need["worker_price"]}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"timeout_s": (1, 60), "tries": (1, 6), "workers": (1, 5000)}):
        return [("design", False)]
    m = simulate(need, design)
    hours = m["hours"]
    return [
        ("success", all(hours[h]["success"] >= Fraction(need["success"][h], 100) for h in hours)),
        ("wait", m["wait"] <= need["wait_s"]),
        ("office", all(hours[h]["office"] <= need["office_rps"] for h in hours)),
        ("workers", all(hours[h]["busy"] <= design["workers"] * Fraction(80, 100) for h in hours)),
        ("cost", m["cost"] <= need["budget"]),
    ]

TOP, MOST = 10**6, 10**6


def cheapest(need):
    best = None
    for timeout in range(1, 61):
        for tries in range(1, need["wait_s"] // timeout + 1):
            if tries > 6:
                break
            m = simulate(need, {"timeout_s": timeout, "tries": tries, "workers": 1})["hours"]
            if any(m[h]["success"] * 100 < need["success"][h] or m[h]["office"] > need["office_rps"] for h in m):
                continue
            workers = max(-(-m[h]["busy"] * 5 // 4) for h in m)
            if workers <= 5000 and (best is None or workers < best):
                best = int(workers)
    return best * need["worker_price"] if best else None


def draw(small, kind):
    def hour(first, gaps, quick, never):
        rows, second, left = [], first, 100 - never
        for i in range(gaps):
            part = left if i == gaps - 1 else min(left - (gaps - 1 - i), max(1, left * quick // 100))
            rows.append([second, part])
            left -= part
            second += rng.randint(1, 3 + 3 * i)
        return rows
    never = rng.randint(5, 30) if kind == "dead" else rng.randint(0, 15)
    calm = hour(rng.randint(1, 2), rng.randint(2, 4), rng.randint(60, 90), rng.randint(0, 3))
    slow = hour(rng.randint(1, 5), rng.randint(2, 5), rng.randint(30, 80), never)
    renewals = rng.randint(1, 12) if small else rng.randint(20, 200)
    return {
        "renewals": renewals,
        "answers": {"calm": calm, "slow": slow},
        "success": {"calm": rng.randint(95, 99), "slow": rng.randint(75, 97)},
        "wait_s": rng.choice([10, 15, 20, 30, 45]),
        "office_rps": max(1, renewals * rng.randint(105, 140 if kind == "storm" else 200) // 100),
        "worker_price": rng.randint(2, 60),
        "budget": 1,
    }


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    need = draw(size == "small", kind)
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.93:
            continue
        need["budget"] = TOP
    else:
        none = low > 1 and rng.random() < 0.12
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 2, 5]) // 100
    if need["budget"] > MOST:
        continue
    print(json.dumps(need))
    made += 1
