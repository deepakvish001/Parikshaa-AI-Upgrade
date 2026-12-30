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
    """The gateway at its peak with one zone down, in exact fractions. A busy of None means that no zone is left."""
    zones, timeout, tries = design["zones"], design["timeout_ms"], design["tries"]
    held, answered = 0, 0
    for ms, percent in need["answers"]:
        if ms <= timeout:
            held += (percent - answered) * ms
            answered = percent
    cut = Fraction(100 - answered, 100)
    call_ms = Fraction(held, 100) + cut * timeout
    calls = sum(cut**k for k in range(tries))
    copy = (zones - 1) * need["copy_ms"]
    busy = Fraction(need["payments"], 1000) * (copy + calls * call_ms)
    left = (zones - 1) * design["servers"] * need["workers"]
    return {
        "paid": 1 - cut**tries,
        "wait_ms": copy + tries * timeout + (tries - 1) * need["gap_ms"],
        "bank_calls": need["payments"] * calls,
        "worker_busy": busy / left if left else None,
        "cost": zones * (need["zone_price"] + design["servers"] * need["server_price"]),
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"zones": (1, 4), "servers": (1, 100), "timeout_ms": (100, 5000), "tries": (1, 5)}
    if bad_design(design, limits) or design["timeout_ms"] % 100:
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("paid", m["paid"] * 10000 >= need["paid_of_10000"]),
        ("wait", m["wait_ms"] <= need["wait_ms"]),
        ("bank", m["bank_calls"] <= need["bank_calls"]),
        ("workers", m["worker_busy"] is not None and m["worker_busy"] <= Fraction(70, 100)),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    costs = []
    for zones in (2, 3, 4):
        for timeout in sorted({ms for ms, _ in need["answers"]}):
            for tries in range(1, 6):
                base = {"zones": zones, "servers": 1, "timeout_ms": timeout, "tries": tries}
                m = simulate(need, base)
                held = dict(report(need, base))
                if held["paid"] and held["wait"] and held["bank"]:
                    servers = 1
                    while servers <= 100 and m["worker_busy"] / servers > Fraction(70, 100):
                        servers += 1
                    if servers <= 100:
                        costs.append(zones * (need["zone_price"] + servers * need["server_price"]))
    return min(costs) if costs else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    way = rng.choice(["bank", "hurry", "strict", "zones"]) if kind == "mix" else kind
    rows, ms, pc = [], rng.randint(1, 4) * 100, rng.randint(45, 85)
    for _ in range(rng.randint(2, 4) if small else rng.randint(4, 7)):
        rows.append([ms, pc])
        ms, pc = ms + rng.choice([1, 2, 3, 5, 8]) * 100 + ms // 200 * 100, pc + max(1, (99 - pc) // 2)
        if ms > 5000 or pc > 99:
            break
    payments = rng.randint(5, 60) if small else rng.randint(200, 3000)
    need = {
        "payments": payments,
        "answers": rows,
        "copy_ms": rng.choice([5, 20, 60, 150]),
        "gap_ms": rng.choice([0, 50, 100, 200]),
        "wait_ms": rng.randint(6, 20) * 100 if way == "hurry" else rng.randint(20, 90) * 100,
        "paid_of_10000": rng.choice([9990, 9995, 9999]) if way == "strict" else rng.choice([9500, 9800, 9900, 9950, 9990]),
        "bank_calls": payments * (rng.randint(102, 125) if way == "bank" else rng.randint(120, 200)) // 100 + 1,
        "workers": rng.choice([2, 4, 8] if small else [20, 50, 100]),
        "server_price": rng.randint(5, 40),
        "zone_price": rng.randint(1, 25) if way == "zones" else rng.randint(20, 150),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.95:
            continue
        need["budget"] = 3000
    else:
        none = rng.random() < 0.14
        need["budget"] = low - rng.randint(1, 3) if none else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
