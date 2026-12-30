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
    """The peak just after one zone has died. The numbers are exact."""
    zones, servers, copies = design["zones"], design["servers"], design["copies"]
    people, joins, price = need["kinds"][design["kind"]]
    left = zones - 1
    storm = left * servers * joins  # people let in each second
    requests = need["messages"] * min(copies, left) + storm * need["history"]
    zone = need["zone_price"] + servers * price + design["stores"] * need["store_price"]
    return {
        "room_for": left * servers * people,
        "back_after": Fraction(need["online"], zones * storm),
        "store_busy": Fraction(requests, left * design["stores"] * need["store_ops"]),
        "copies_left": copies - 1,
        "cost": zones * zone + copies * need["copy_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"zones": (2, 5), "kind": (0, 2), "servers": (1, 100), "stores": (1, 100), "copies": (1, 5)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("room", m["room_for"] >= need["online"]),
        ("back", m["back_after"] <= need["back_s"]),
        ("store", m["store_busy"] <= Fraction(80, 100)),
        ("safe", design["copies"] <= design["zones"] and m["copies_left"] >= need["safe"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    most, costs, copies = {**need, "budget": 10**9}, [], need["safe"] + 1
    for zones in range(max(2, copies), 6):
        for kind in range(3):
            one = {"zones": zones, "kind": kind, "servers": 1, "stores": 1, "copies": copies}
            m = simulate(most, one)
            servers = max(-(-need["online"] // m["room_for"]), -(-m["back_after"] // need["back_s"]))
            one["servers"] = int(servers)
            one["stores"] = int(max(1, -(-simulate(most, one)["store_busy"] * 5 // 4)))
            if all(ok for _, ok in report(most, one)):
                costs.append(simulate(most, one)["cost"])
    return min(costs) if costs else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    people = rng.choice([500, 800, 1000] if small else [5000, 8000, 10000])
    joins = rng.choice([20, 30, 50] if small else [100, 200, 300])
    price = rng.randint(8, 25)
    kinds = [[people, joins, price]]
    for _ in range(2):  # bigger machines: cheaper for a person, slower or quicker to let people in
        people = people * rng.randint(15, 25) // 10
        joins = max(1, joins * rng.randint(6, 22) // 10)
        price = price * rng.randint(13, 21) // 10
        kinds.append([people, joins, price])
    rng.shuffle(kinds)
    ops = rng.choice([1000, 2000] if small else [10000, 20000, 40000])
    need = {
        "online": rng.randint(1000, 9000) if small else rng.randint(50000, 1200000),
        "messages": rng.randint(50, 1500) if small else rng.randint(2000, 60000),
        "kinds": kinds,
        "back_s": rng.choice([5, 10, 20, 30, 60]),
        "history": rng.randint(6, 25) if kind == "storm" else rng.randint(1, 12),
        "store_ops": ops,
        "safe": rng.choice([0, 1, 1, 1, 2, 2, 3]),
        "zone_price": rng.randint(60, 200) if kind == "dear" else rng.randint(0, 50),
        "store_price": rng.randint(15, 60),
        "copy_price": rng.randint(5, 40),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.7:
            continue
        need["budget"] = 700 if small else 10**5
    else:
        if small and low > 900:
            continue
        none = rng.random() < 0.13 and low > 1
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 2, 4]) // 100
    print(json.dumps(need))
    made += 1
