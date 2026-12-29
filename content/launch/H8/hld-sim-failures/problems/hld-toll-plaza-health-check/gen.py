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
    """The plaza's servers with this design. Every value is an exact fraction."""
    servers, interval = design["servers"], design["interval_s"]
    timeout, threshold = design["timeout_s"], design["threshold"]
    miss = Fraction([bad for seconds, bad in need["misses"] if seconds <= timeout][-1], 1000)
    notice = interval * threshold + timeout  # it dies just after a good check
    lost = Fraction(need["rate"], servers) * notice
    checks = Fraction(need["lanes"], interval)  # a second, on each server
    alarms = servers * checks * 86400 * miss ** threshold
    load = Fraction(need["rate"], servers - 1) + checks
    cost = servers * (need["server_price"] + checks * need["check_price"])
    return {"notice": notice, "lost": lost, "alarms": alarms, "load": load, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"servers": (2, 200), "interval_s": (1, 30), "timeout_s": (1, 10), "threshold": (1, 8)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("lost", m["lost"] <= need["lost_limit"]),
        ("alarms", m["alarms"] <= need["alarms_a_day"]),
        ("load", m["load"] <= Fraction(70, 100) * need["server_rps"]),
        ("cost", m["cost"] <= need["budget"]),
    ]

TOP, MOST = 10**6, 10**6


def cheapest(need):
    best = None
    for h in range(1, 9):
        for i in range(1, 31):
            spare = 7 * need["server_rps"] * i - 10 * need["lanes"]  # times 10 * i
            if spare <= 0:
                continue
            for t, miss in need["misses"]:
                servers = max(2, 10 * i * need["rate"] // spare, need["rate"] * (i * h + t) // need["lost_limit"])
                while servers <= 200 and (10 * i * need["rate"] > spare * (servers - 1) or need["rate"] * (i * h + t) > need["lost_limit"] * servers):
                    servers += 1
                if servers > 200:
                    continue
                if servers * need["lanes"] * 86400 * miss ** h > need["alarms_a_day"] * i * 1000 ** h:
                    continue
                if best is None or servers * need["server_price"] < best:
                    cost = simulate(need, {"servers": servers, "interval_s": i, "timeout_s": t, "threshold": h})["cost"]
                    best = cost if best is None else min(best, cost)
    return None if best is None else -(-best.numerator // best.denominator)


def draw(small, kind):
    rps = rng.choice([200, 300, 500]) if small else rng.choice([300, 500, 800, 1200])
    rate = rng.randint(rps, rps * 5) if small else rng.randint(rps * 5, rps * 40)
    seconds, bad, misses = 1, rng.randint(150, 400) if kind == "noisy" else rng.randint(20, 150), []
    for _ in range(rng.randint(1, 4)):
        misses.append([seconds, bad])
        seconds, bad = seconds + rng.randint(1, 3), bad * rng.randint(20, 60) // 100
        if bad < 1 or seconds > 10:
            break
    share = max(1, rps * 7 // 10)
    return {
        "rate": rate,
        "server_rps": rps,
        "lanes": rng.randint(4, 30) if small else rng.randint(20, 200),
        "misses": misses,
        "lost_limit": share * (rng.randint(2, 8) if kind == "tight" else rng.randint(6, 40)),
        "alarms_a_day": rng.choice([1, 2, 5, 10, 24]),
        "server_price": rng.randint(200, 900),
        "check_price": rng.randint(1, 20) if small else rng.randint(1, 10),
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
