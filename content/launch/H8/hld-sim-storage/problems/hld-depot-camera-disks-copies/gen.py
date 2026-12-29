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
    """What this store holds, how safe it is and what it costs. The numbers are exact fractions."""
    tb, price, fail_percent = need["types"][design["type"]]
    disks, copies = design["disks"], design["copies"]
    data = need["cameras"] * need["gb_day"] * 365 * need["years"]
    filled = Fraction(data * copies, disks * tb * 1000)
    p = Fraction(fail_percent, 100)
    hours = Fraction(tb * 1000, need["rebuild_gb"])
    loss = copies * p * (p * hours / 8760) ** (copies - 1)
    return {"filled": filled, "loss": loss, "cost": disks * price}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"type": (0, len(need["types"]) - 1), "disks": (1, 1000), "copies": (1, 4)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("space", m["filled"] <= Fraction(80, 100)),
        ("apart", design["disks"] >= design["copies"]),
        ("loss", m["loss"] <= Fraction(1, need["loss_one_in"])),
        ("rack", design["disks"] <= need["slots"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    """The least cost of a design that holds everything but the budget, with its disks."""
    data = need["cameras"] * need["gb_day"] * 365 * need["years"]
    found = []
    for kind, (tb, price, _) in enumerate(need["types"]):
        for copies in range(1, 5):
            disks = max(copies, -(-data * copies // (tb * 800)))
            design = {"type": kind, "disks": disks, "copies": copies}
            if all(ok for _, ok in report({**need, "budget": 10**12}, design)):
                found.append((disks * price, disks))
    return min(found) if found else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    types = []
    for tb in sorted(rng.sample([1, 2, 4, 8, 16] if small else [4, 6, 8, 10, 12, 16, 20, 24], rng.randint(2, 3 if small else 5))):
        price = 20 + tb * rng.randint(12, 30) if small else 2000 + tb * rng.randint(1100, 2400)
        types.append([tb, price, rng.randint(1, 5)])
    rng.shuffle(types)
    need = {
        "cameras": rng.randint(1, 8) if small else rng.randint(20, 300),
        "gb_day": rng.randint(1, 5) if small else rng.randint(4, 40),
        "years": 1 if kind == "little" else rng.randint(1, 2) if small else rng.randint(1, 5),
        "types": types,
        "rebuild_gb": rng.choice([50, 100, 200, 400]),
        "loss_one_in": 1,
        "slots": 1000,
        "budget": 1,
    }
    if kind == "little":  # a small depot: one disk could hold everything, and the copies still need a disk each
        need["cameras"], need["gb_day"] = rng.randint(1, 4), rng.randint(1, 5 if small else 12)
    # a loss limit close to what one of the types reaches with 1 to 4 copies
    pick = {"type": rng.randrange(len(types)), "disks": 1, "copies": rng.choice([1, 2, 2, 2, 3, 3, 4] if kind != "safe" else [2, 3])}
    one_in = min(10**9, int(1 / simulate(need, pick)["loss"]) * rng.randint(60, 100) // 100)
    step = 10 ** max(0, len(str(one_in)) - 2)
    need["loss_one_in"] = max(1, one_in // step * step)
    low = cheapest(need)
    if low is None:
        continue
    if kind == "rack" and low[1] > 1:
        need["slots"] = low[1] - rng.randint(0, 1)
        low = cheapest(need)
    else:
        need["slots"] = min(1000, low[1] + rng.randint(0, low[1]))
    if low is None:
        if rng.random() < 0.7:
            continue
        need["budget"] = 5000 if small else 5 * 10**7
    else:
        none = rng.random() < 0.17
        need["budget"] = low[0] - 1 if none else low[0] + low[0] * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
