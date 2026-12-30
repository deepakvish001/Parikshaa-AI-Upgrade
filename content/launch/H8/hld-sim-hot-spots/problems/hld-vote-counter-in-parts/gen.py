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
    """What the parts, the screen and a crash look like in the final minute, in exact numbers."""
    parts, readers = design["parts"], design["readers"]
    hold, refresh = design["hold_ms"], design["refresh_ms"]
    writes = Fraction(need["servers"] * 1000, hold) if hold > 0 else Fraction(need["votes"])
    write_busy = writes / parts * need["write_ms"]
    read_busy = Fraction(1000, refresh) * need["read_ms"]
    round_ms = -(-parts // readers) * need["read_ms"]
    return {
        "busy_ms": write_busy + read_busy,
        "age_ms": hold + refresh + round_ms,
        "lost": Fraction(need["votes"] * hold, 1000 * need["servers"]),
        "cost": parts * need["part_price"] + readers * need["reader_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"parts": (1, 100), "readers": (1, 20), "hold_ms": (0, 5000), "refresh_ms": (100, 10000)}
    if bad_design(design, limits) or design["hold_ms"] % 100 or design["refresh_ms"] % 100:
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("busy", m["busy_ms"] <= 700),
        ("age", m["age_ms"] <= need["max_age_ms"]),
        ("loss", m["lost"] <= need["max_loss"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    best = None
    longest = min(5000, need["max_loss"] * 1000 * need["servers"] // need["votes"] // 100 * 100)
    for readers in range(1, 21):
        for parts in range(readers, 101):
            cost = parts * need["part_price"] + readers * need["reader_price"]
            if best is not None and cost >= best:
                break
            left = need["max_age_ms"] - -(-parts // readers) * need["read_ms"]
            for hold in range(0, longest + 1, 100):
                refresh = min(10000, (left - hold) // 100 * 100)
                if refresh < 100:
                    break
                writes = need["servers"] * 1000 / hold if hold else need["votes"]
                if writes / parts * need["write_ms"] + 1000 / refresh * need["read_ms"] > 700.001:
                    continue
                design = {"parts": parts, "readers": readers, "hold_ms": hold, "refresh_ms": refresh}
                if report({**need, "budget": 10**9}, design)[0][1]:
                    best = cost
                    break
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made, nones = 0, 0
while made < t:
    small = size == "small"
    servers = rng.randint(2, 40) if small else rng.randint(40, 500)
    each = rng.randint(5, 60) if small else rng.randint(20, 200)  # votes a second on one server
    write_ms = rng.choice([4, 6, 10, 20] if small else [2, 4, 6, 10])
    need = {
        "votes": min(100000, servers * each + rng.randint(0, servers)),
        "servers": servers,
        "write_ms": write_ms,
        "read_ms": rng.choice([20, 30, 50]) if kind == "reads" else rng.choice([4, 8, 15, 25]),
        "max_age_ms": rng.randint(4, 12) * 100 + rng.randint(0, 99) if small else rng.randint(5, 40 if kind == "loose" else 14) * 100 + rng.randint(0, 99),
        "max_loss": each * rng.choice([0, 0, 1, 2, 3, 5, 9]) // 10 if kind != "loose" else each * rng.randint(1, 4),
        "part_price": rng.randint(20, 90),
        "reader_price": rng.randint(10, 150) if kind != "reads" else rng.randint(5, 60),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if nones >= max(1, t // 6) or rng.random() < 0.7:
            continue
        nones += 1
        need["budget"] = 400 if small else 20000
    else:
        if small and low > 12 * need["part_price"]:
            continue
        if low == need["part_price"] + need["reader_price"] and rng.random() < 0.8:
            continue
        cut = rng.random() < 0.1
        need["budget"] = low - 1 if cut else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
