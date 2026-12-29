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
    """One day in the centre: the fullest disk, the sheets left in the evening, the smallest team, the price."""
    scan, read, upload, move = design["scan"], design["read"], design["upload"], design["move"]
    paper = scanned = checked = fullest = 0  # `checked` is the read pile
    for t, came in enumerate(need["sheets"]):
        moved = move if t >= need["noon"] else 0
        scan_rate, read_rate, upload_rate = need["rates"][t]
        paper += came
        checked -= min(checked, max(0, upload + moved) * upload_rate)
        done = min(scanned, max(0, read - moved) * read_rate)
        scanned -= done
        checked += done
        done = min(paper, scan * scan_rate)
        paper -= done
        scanned += done
        fullest = max(fullest, scanned + checked)
    prices = need["prices"]
    cost = scan * prices[0] + read * prices[1] + upload * prices[2] + abs(move) * need["move_price"]
    return {"smallest": min(read - move, upload + move), "fullest": fullest, "left": paper + scanned + checked, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"scan": (1, 15), "read": (1, 15), "upload": (1, 15), "move": (-14, 14)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("staff", m["smallest"] >= 1),
        ("disk", m["fullest"] <= need["room"]),
        ("evening", m["left"] == 0),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    slots, noon, prices = range(len(need["sheets"])), need["noon"], need["prices"]
    total = sum(need["sheets"])

    def stage(comes, people, later, which, same_slot):
        pile, out = 0, []
        for t in slots:
            pile += comes[t] if same_slot else 0
            done = min(pile, (people if t < noon else later) * need["rates"][t][which])
            pile += -done if same_slot else comes[t] - done
            out.append(done)
        return out

    def holds(scanned, read, upload, move):
        out = stage(read, upload, upload + move, 2, False)
        disk = 0
        for t in slots:
            disk += scanned[t] - out[t]
            if disk > need["room"]:
                return False
        return sum(out) == total

    best = 10**5 + 1
    for scan in range(1, 16):
        scanned = stage(need["sheets"], scan, scan, 0, True)
        if sum(scanned) < total:
            continue
        for reader in range(1, 16):
            for move in range(-14, reader):
                fixed = scan * prices[0] + reader * prices[1] + abs(move) * need["move_price"]
                low, high = max(1, 1 - move), min(15, (best - 1 - fixed) // prices[2])
                if low > high:
                    continue
                read = stage(scanned, reader, reader - move, 1, False)
                if sum(read) < total or not holds(scanned, read, high, move):
                    continue
                while low < high:
                    middle = (low + high) // 2
                    if holds(scanned, read, middle, move):
                        high = middle
                    else:
                        low = middle + 1
                best = fixed + low * prices[2]
    return best if best <= 10**5 else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    n = rng.randint(6, 9) if small else rng.randint(14, 20)
    noon = rng.randint(n // 3, 2 * n // 3)
    scan, fast, slow = rng.randint(30, 60), rng.randint(30, 50), rng.randint(10, 20)
    turn = {"read": 0, "upload": 1}.get(kind, rng.randint(0, 2))
    rates = []
    for x in range(n):
        first = x < noon + rng.choice([0, 0, 0, 1, -1])
        if turn == 2:
            pair = [fast, fast] if rng.random() < 0.7 else [slow, fast]
        else:
            pair = [slow, fast] if first == (turn == 0) else [fast, slow]
        rates.append([scan] + [max(1, v + rng.randint(-3, 3)) for v in pair])
    load = rng.randint(20, 70) if small else rng.randint(100, 260)
    stop = n - rng.randint(2, 3) if small else n - rng.randint(3, 6)
    sheets = [rng.randint(load // 2, load) if x < stop else 0 for x in range(n)]
    if rng.random() < 0.5:
        sheets[rng.randrange(max(1, stop - 1))] += load * rng.randint(1, 2)
    base = rng.randint(200, 400)
    need = {
        "sheets": sheets,
        "rates": rates,
        "noon": noon,
        "room": load * rng.randint(12, 40) // 10,
        "prices": [base + rng.randint(-80, 80), base + rng.randint(-50, 150), base + rng.randint(-50, 150)],
        "move_price": rng.choice([0, 20, 50, 100, 300]),
        "budget": 1,
    }
    low = cheapest(need)
    if small and low is not None and low > 10 * base:
        continue
    if low is None:
        if rng.random() < 0.97:
            continue
        need["budget"] = 9 * base if small else 40 * base
    else:
        none = rng.random() < 0.12
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 1, 3]) // 100
    print(json.dumps(need))
    made += 1
