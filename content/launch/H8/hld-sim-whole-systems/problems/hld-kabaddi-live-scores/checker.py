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
    """The seconds of the raid. Loads and rooms are operations a second of all servers together, as exact fractions."""
    edges, every, keep = design["edges"], design["every"], design["keep"]
    phones = need["viewers"] + need["joiners"]
    edge_room = Fraction(80 * edges * need["edge_ops"], 100)
    origin_room = Fraction(80 * (design["origins"] - 1) * need["origin_ops"], 100)
    if design["push"]:
        edge_ok = phones <= edges * need["edge_conns"]
        origin_load = edges * need["answers"] * need["burst"]
        late = phones * need["burst"] / edge_room
    else:
        asked = Fraction(phones, every)
        edge_ok = asked <= edge_room
        origin_load = asked if keep == 0 else min(asked, Fraction(edges * need["answers"], keep))
        late = every + keep
    cost = edges * need["edge_price"] + design["origins"] * need["origin_price"]
    return {"edge_ok": edge_ok, "origin_ok": origin_load <= origin_room, "late": late, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"push": (0, 1), "every": (1, 60), "keep": (0, 60), "edges": (1, 500), "origins": (2, 50)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("edge", m["edge_ok"]),
        ("origin", m["origin_ok"]),
        ("fresh", m["late"] <= need["late_s"]),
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
