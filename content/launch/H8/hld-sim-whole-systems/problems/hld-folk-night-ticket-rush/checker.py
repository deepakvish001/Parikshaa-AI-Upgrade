# Any design that holds every need is right: the simulator says so, not the reference's design.
# The program prints two lines for each case, the design as JSON (null when there is none) and what it says of the needs;
# only the design counts here, and it is run again.
import json
import sys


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


def fail(why):
    print(why)
    sys.exit(1)


needs = [json.loads(x) for x in open(sys.argv[1]).read().split("\n")[1:] if x.strip()]
wanted = [x for x in open(sys.argv[2]).read().split("\n") if x.strip()]
said = [x for x in open(sys.argv[3]).read().split("\n") if x.strip()]
if len(said) != 2 * len(needs):
    fail(f"two lines for each case: {2 * len(needs)}, not {len(said)}")
for i, need in enumerate(needs):
    try:
        design = json.loads(said[2 * i])
    except ValueError:
        fail(f"case {i + 1}: the design is not JSON")
    possible = json.loads(wanted[2 * i]) is not None
    if design is None:
        if possible:
            fail(f"case {i + 1}: a design exists")
        continue
    try:
        broken = [name for name, ok in report(need, design) if not ok]
    except Exception as e:
        fail(f"case {i + 1}: the simulator cannot run this design ({type(e).__name__})")
    if broken:
        fail(f"case {i + 1}: does not hold: {', '.join(broken)}")
    if not possible:
        fail(f"case {i + 1}: this design holds and the reference found none: tell us")
