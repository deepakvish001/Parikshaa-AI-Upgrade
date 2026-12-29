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


def first(need):
    for hold in range(20, 0, -1):
        for doors in range(1, 41):
            for slots in range(1, 41):
                if doors * need["door_price"] + slots * need["slot_price"] > need["budget"]:
                    break
                design = {"doors": doors, "hold": hold, "slots": slots}
                if all(ok for _, ok in report(need, design)):
                    return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
