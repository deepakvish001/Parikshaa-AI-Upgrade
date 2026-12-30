import json


def plan(need):
    form, goal = need["form_min"], need["goal"]
    bank_down = range(need["down"][0], sum(need["down"]))
    minutes = sum(1 for m in range(form, need["by"]) if m not in bank_down)
    entries = goal + (goal - 1) // (need["quit_every"] - 1)  # so many must come in for goal payers
    if minutes == 0 or entries > need["crowd"]:
        return None
    fewest_doors = -(-entries // ((need["by"] - form) * need["per_door"]))
    fewest_slots = -(-goal // (minutes * need["per_slot"]))
    for doors in range(fewest_doors, 41):
        for slots in [doors * need["per_door"] // need["per_slot"]]:
            if doors * need["door_price"] + slots * need["slot_price"] > need["budget"]:
                break
            for hold in range(form + 1, 21):
                design = {"doors": doors, "hold": hold, "slots": slots}
                if all(ok for _, ok in report(need, design)):
                    return design
    return None


# ---- The simulator. The judge runs your design in the same one. ----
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


def main():
    for _ in range(int(input())):
        need = json.loads(input())
        design = plan(need)
        print(json.dumps(design))
        if design is None:
            print("no design")
        else:
            print(*[f"{name}:{'ok' if ok else 'fail'}" for name, ok in report(need, design)])


main()
