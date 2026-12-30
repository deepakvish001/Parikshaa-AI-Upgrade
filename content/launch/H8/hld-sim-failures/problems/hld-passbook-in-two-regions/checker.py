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
    """What each disaster of the list does to the passbook with this design, in minutes."""
    standby, sync = design["standby"], design["sync"]
    ship, gap = design["ship_min"], 60 * design["snap_h"]
    loss, back = [], []
    for d in need["disasters"]:
        if d["kind"] == "region":
            missing = max(0, need["servers"] - standby)
            down = d["minutes"] + missing * need["start_min"]
            if standby == 0:
                down += need["load_min"] + Fraction(gap, need["replay"])
            elif not sync:
                down += Fraction(ship, need["replay"])
            loss.append(0 if sync else ship + need["send_min"])
            back.append(down)
        elif d["kind"] == "garbled":
            loss.append(gap + d["minutes"])
            back.append(d["minutes"] + need["load_min"])
        else:  # the link between the regions is cut
            loss.append(0)
            back.append(d["minutes"] if sync else 0)
    entry_ms = need["own_ms"] + (need["trip_ms"] if sync else 0)
    cost = standby * need["server_price"] + Fraction(24, design["snap_h"]) * need["snap_price"]
    cost += need["sync_price"] if sync else Fraction(1440, ship) * need["ship_price"]
    return {"loss": loss, "back": back, "entry_ms": entry_ms, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"standby": (0, 12), "sync": (0, 1), "ship_min": (1, 60), "snap_h": (1, 48)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("loss", all(x <= d["loss_min"] for x, d in zip(m["loss"], need["disasters"]))),
        ("back", all(x <= d["back_min"] for x, d in zip(m["back"], need["disasters"]))),
        ("entry", m["entry_ms"] <= need["limit_ms"]),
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
