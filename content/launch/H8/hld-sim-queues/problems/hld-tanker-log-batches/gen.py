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
    """What the writer does in each row of the day with this design. The numbers are exact fractions."""
    batch, wait, writers = design["batch"], design["wait_ms"], design["writers"]
    delay = busy = writes = Fraction(0)
    biggest = 0
    for rate, count in need["hours"]:
        n = min(batch, rate * wait // 1000 + 1)
        close = Fraction((batch - 1) * 1000, rate) if n == batch else wait
        write = need["fixed_ms"] + Fraction(n * need["log_us"], 1000)
        delay = max(delay, close + write)
        busy = max(busy, Fraction(rate, n) * write / (1000 * writers))
        writes += Fraction(count * 3600 * rate, n)
        biggest = max(biggest, n)
    cost = writers * need["writer_price"] + writes * need["write_price"] / 1000000
    return {"delay": delay, "biggest": biggest, "busy": busy, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"batch": (1, 500), "wait_ms": (0, 5000), "writers": (1, 100)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("delay", m["delay"] <= need["limit_ms"]),
        ("lost", m["biggest"] <= need["max_lost"]),
        ("busy", m["busy"] <= Fraction(80, 100)),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    rows, fixed, log = need["hours"], need["fixed_ms"], need["log_us"]

    def safe(batch, wait):
        for rate, _ in rows:
            n = min(batch, rate * wait // 1000 + 1)
            close = (batch - 1) * 1000 if n == batch else wait * rate
            if n > need["max_lost"] or 1000 * close + rate * (1000 * fixed + n * log) > 1000 * rate * need["limit_ms"]:
                return False
        return True

    best = None
    for batch in range(1, 501):
        if not safe(batch, 0):
            continue
        low, high = 0, 5000
        while low < high:
            middle = (low + high + 1) // 2
            if safe(batch, middle):
                low = middle
            else:
                high = middle - 1
        m = simulate(need, {"batch": batch, "wait_ms": low, "writers": 1})
        writers = max(1, -(-m["busy"] * 100 // 80))
        cost = m["cost"] + (writers - 1) * need["writer_price"]
        if writers <= 100 and (best is None or cost < best):
            best = cost
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    k = rng.randint(1, 3) if small else rng.randint(2, 4)
    cuts = sorted(rng.sample(range(1, 24), k - 1))
    counts = [b - a for a, b in zip([0] + cuts, cuts + [24])]
    if small:
        rates = [rng.choice([20, 50, 100, 200, 400]) for _ in counts]
    else:
        rates = [rng.randint(5, 120) if i % 2 else rng.randint(800, 5000) for i in range(k)]
    need = {
        "hours": [[r, c] for r, c in zip(rates, counts)],
        "fixed_ms": rng.randint(5, 20) if small else rng.randint(5, 60),
        "log_us": rng.choice([100, 500, 1000]) if small else rng.choice([20, 50, 100, 200] if kind != "heavy" else [300, 500, 900]),
        "limit_ms": rng.randint(20, 90) if small else rng.randint(100, 3000),
        "max_lost": rng.randint(2, 12) if small else rng.randint(30, 600),
        "writer_price": rng.randint(5, 60) if small else rng.randint(20, 400),
        "write_price": rng.choice([2, 5, 10, 20]) if small else rng.choice([20, 100, 300, 800]),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.8:
            continue
        need["budget"] = 5000
    else:
        none = rng.random() < 0.15 and low > 1
        up = -(-low // 1)
        need["budget"] = min(10**6, int(up - 1 if none else max(up, low + low * rng.choice([0, 0, 1, 3]) // 100)))
        if need["budget"] < 1:
            continue
    print(json.dumps(need))
    made += 1
