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
    """The ledger with this design: copies left in the worst failure, load of a copy, wait of a write, price."""
    write, read = design["write"], design["read"]
    waits = sorted(need["ms"][s] for s in "abcdef" for _ in range(design[s]))
    copies = len(waits)
    fewest = min(sum(design[s] for s in "abcdef" if s not in down) for down in [[]] + need["failures"])
    load = Fraction(need["reads"] * read, copies) + need["writes"] if copies else None
    write_ms = waits[write - 1] if write <= copies else None  # it would wait for a copy that does not exist
    cost = sum(design[s] * need["price"][s] for s in "abcdef")
    return {"copies": copies, "fewest": fewest, "load": load, "write_ms": write_ms, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {s: (0, 2) for s in "abcdef"}
    if bad_design(design, {**limits, "write": (1, 12), "read": (1, 12)}):
        return [("design", False)]
    m = simulate(need, design)
    write, read = design["write"], design["read"]
    return [
        ("fresh", write + read > m["copies"] and 2 * write > m["copies"]),
        ("live", m["fewest"] >= write and m["fewest"] >= read),
        ("load", m["load"] is not None and m["load"] <= need["copy_rps"]),
        ("write_ms", m["write_ms"] is not None and m["write_ms"] <= need["limit_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]

TOP, MOST, KIND = 12000, 12000, A[3]
LISTS = [[code // 3 ** i % 3 for i in range(6)] for code in range(1, 729)]


def cheapest(need):
    """Picks a design that lives through the list, sets the limits around it, and finds the cheapest within them."""
    price, ms = list(need["price"].values()), list(need["ms"].values())
    order = sorted(range(6), key=lambda i: ms[i])
    downs = [["abcdef".index(s) for s in down] for down in need["failures"]]
    points = []
    for n in LISTS:
        copies = sum(n)
        fewest = copies - max([sum([n[i] for i in down]) for down in downs])
        if 2 * fewest <= copies:
            continue
        waits = []
        for i in order:
            waits += [ms[i]] * n[i]
        cost = sum([x * y for x, y in zip(n, price)])
        for read in range(copies + 1 - fewest, copies // 2 + 2):
            write = max(copies + 1 - read, copies // 2 + 1)
            points.append((cost, need["reads"] * read, copies, waits[write - 1], read, write))
    if not points:
        return None
    if KIND == "reads":  # a read quorum smaller than the write quorum
        points = [p for p in points if p[4] + 1 < p[5]] or points
    wanted = [p for p in points if 3 <= p[2] <= 9] or points
    _, work, copies, wait, _, _ = rng.choice(wanted)
    need["copy_rps"] = need["writes"] + -(-work // copies) * rng.choice([100, 100, 105, 120]) // 100
    need["limit_ms"] = wait + rng.choice([0, 0, 1, 5])
    room = need["copy_rps"] - need["writes"]
    fits = [c for c, work, copies, wait, _, _ in points if work <= room * copies and wait <= need["limit_ms"]]
    return min(fits) if fits else None


def draw(small, kind):
    base = rng.randint(20, 100)
    need = {
        "price": {s: base + rng.randint(0, base * (3 if kind == "dear" else 1)) for s in "abcdef"},
        "ms": {s: rng.choice([2, 3, 5, 9, 14, 20, 35, 60]) for s in "abcdef"},
        "failures": [[s] for s in sorted(rng.sample("abcdef", rng.randint(3, 6)))],
        "reads": rng.randint(50, 400) if small else rng.randint(500, 9000),
        "writes": rng.randint(5, 60) if small else rng.randint(20, 800),
        "copy_rps": 100 if small else 1000,
        "limit_ms": rng.randint(2, 60),
        "budget": 1,
    }
    for _ in range(rng.randint(1, 3) if kind == "pairs" else rng.randint(0, 1)):
        group = sorted(rng.sample("abcdef", rng.randint(2, 3)))
        if group not in need["failures"] and len(need["failures"]) < 8:
            need["failures"].append(group)
    rng.shuffle(need["failures"])
    return need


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
