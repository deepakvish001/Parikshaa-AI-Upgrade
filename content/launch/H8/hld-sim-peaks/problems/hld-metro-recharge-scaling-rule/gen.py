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
    """One day under this rule: the slots with overload, the turns and the bill."""
    up, down, step = design["up"], design["down"], design["step"]
    n, way, turns, overload, paid = need["start"], 0, 0, 0, 0
    last = len(need["load"]) - 1
    for i, load in enumerate(need["load"]):
        room = n * need["server_rps"]
        overload += load > room
        paid += n
        after = n
        if i < last and load * 100 > up * room:
            after = min(need["most"], n + step)
        elif i < last and load * 100 < down * room:
            after = max(need["least"], n - step)
        if after != n:
            now = 1 if after > n else -1
            turns += way == -now
            way = now
        n = after
    return {"overload": overload, "turns": turns, "cost": paid * need["price"]}


def report(need, design):
    """Each need with True when this rule holds it."""
    if bad_design(design, {"up": (5, 100), "down": (0, 95), "step": (1, 10)}) or design["up"] % 5 or design["down"] % 5:
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("overload", m["overload"] == 0),
        ("turns", m["turns"] <= need["max_turns"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    costs = []
    for step in range(1, 11):
        for up in range(5, 101, 5):
            for down in range(0, 100, 5):
                m = simulate(need, {"up": up, "down": down, "step": step})
                if not m["overload"] and m["turns"] <= need["max_turns"]:
                    costs.append(m["cost"])
    return min(costs) if costs else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    rps = rng.choice([200, 400, 500] if small else [500, 800, 1500, 3000])
    top = rng.randint(4, 14) if small else rng.randint(15, 60)
    slots = rng.randint(10, 16) if small else rng.randint(30, 48)
    load, level, peaks = [], rng.randint(12, 35), sorted(rng.sample(range(slots // 6, slots - 1), 2))
    wide = 1.5 if kind == "steep" else rng.choice([2, 3, 4]) * (1 if small else 2)
    shake = 12 if kind == "bumpy" else 3
    for i in range(slots):
        near = max(max(0, 1 - abs(i - p) / wide) * h for p, h in zip(peaks, (100, rng.randint(70, 95))))
        share = max(1, level + (92 - level) * near / 100 + rng.randint(-shake, shake))
        load.append(int(share * top * rps / 100))
    start = min(top + 2, load[0] // rps + rng.randint(1, 3))
    need = {
        "load": load, "server_rps": rps, "start": start,
        "least": rng.randint(1, min(start, 3)), "most": max(start, top + rng.randint(0, 6)),
        "max_turns": rng.choice([1, 2, 3, 3, 4]), "price": rng.randint(2, 40), "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.95:
            continue
        need["budget"] = sum(load) // rps * need["price"] * 3 + 1000
    else:
        need["budget"] = low - 1 if rng.random() < 0.17 else low + low * rng.choice([0, 0, 1, 3]) // 100
    print(json.dumps(need))
    made += 1
