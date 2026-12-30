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
    """The sale minute by minute. A group is all the people let in during one minute."""
    hold, form = design["hold"], need["form_min"]
    waiting, free, entered, sold, late = need["crowd"], need["seats"], 0, 0, 0
    payers, quitters = [], []  # of each group, those who still hold a seat
    bank_down = range(need["down"][0], sum(need["down"]))
    for minute in range(need["by"]):
        old = minute - hold
        if old >= 0:  # 1. holds end
            free += payers[old] + quitters[old]
            late += payers[old]
            payers[old] = quitters[old] = 0
        group = min(design["doors"] * need["per_door"], waiting, free)  # 2. doors
        waiting -= group
        free -= group
        quitting = (entered + group) // need["quit_every"] - entered // need["quit_every"]
        entered += group
        payers.append(group - quitting)
        quitters.append(quitting)
        can_pay = 0 if minute in bank_down else design["slots"] * need["per_slot"]
        for g in range(max(0, old + 1), minute - form + 1):  # 3. and 4. the line, oldest group first
            paid = min(can_pay, payers[g])
            payers[g] -= paid
            can_pay -= paid
            sold += paid
    cost = design["doors"] * need["door_price"] + design["slots"] * need["slot_price"]
    return {"sold": sold, "late": late, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"doors": (1, 40), "hold": (1, 20), "slots": (1, 40)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("sold", m["sold"] >= need["goal"]),
        ("late", m["late"] <= need["late_max"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def fewest(need):
    """Counts that no design can do without."""
    form, goal, a, b = need["form_min"], need["goal"], *need["down"]
    minutes = sum(1 for m in range(form, need["by"]) if not a <= m < a + b)
    people = goal
    while people - people // need["quit_every"] < goal:
        people += 1
    if minutes == 0 or people > need["crowd"]:
        return None
    return -(-people // ((need["by"] - form) * need["per_door"])), -(-goal // (minutes * need["per_slot"]))


def cheapest(need, most_pairs):
    """(cost, its place among the pairs by cost), or None when the first pairs hold nothing."""
    d0, k0 = fewest(need)
    pairs = sorted((d * need["door_price"] + k * need["slot_price"], d, k) for d in range(d0, 41) for k in range(k0, 41))
    most = {**need, "budget": 10**9}
    for i, (cost, d, k) in enumerate(pairs[:most_pairs]):
        for hold in range(need["form_min"] + 1, 21):
            if all(ok for _, ok in report(most, {"doors": d, "hold": hold, "slots": k})):
                return cost, i
    return None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    per_door = rng.choice([5, 8, 10] if small else [15, 20, 30, 50])
    per_slot = rng.choice([1, 2, 3] if small else [2, 3, 5, 6])
    form = rng.randint(1, 3)
    by = rng.randint(form + 6, 14 if small else 30)
    seats = rng.randint(2, 6 if small else 16) * per_door * (by - form) * rng.randint(4, 8) // 10
    a = rng.randint(form + 1, by - 3)
    need = {
        "seats": seats,
        "crowd": seats * rng.randint(12, 40) // 10,
        "goal": max(1, seats * rng.choice([90, 95, 98, 98, 100]) // 100),
        "late_max": seats * rng.choice([0, 1, 2, 5]) // 100,
        "by": by,
        "form_min": form,
        "quit_every": rng.randint(3, 6) if kind == "quitters" else rng.randint(4, 12),
        "per_door": per_door,
        "per_slot": per_slot,
        "down": [a, 0 if kind == "calm" else rng.randint(1, min(7, by - a))],
        "door_price": rng.randint(5, 40),
        "slot_price": rng.randint(5, 40),
        "budget": 1,
    }
    base = fewest(need)
    if base is None or base[0] > 30 or base[1] > 34:
        if base is None and rng.random() < 0.05:  # too few people for the goal, or no minute to pay in
            need["budget"] = 600
            print(json.dumps(need))
            made += 1
        continue
    low = cheapest(need, 90)
    if low is None:
        if rng.random() < 0.95:
            continue
        need["budget"] = (base[0] * need["door_price"] + base[1] * need["slot_price"]) * 6 // 5
    else:
        if low[1] < 2 and rng.random() < 0.85:  # the plain counts were enough: a dull case
            continue
        none = rng.random() < 0.12
        need["budget"] = low[0] - 1 if none else low[0] + low[0] * rng.choice([0, 0, 1, 3]) // 100
    print(json.dumps(need))
    made += 1
