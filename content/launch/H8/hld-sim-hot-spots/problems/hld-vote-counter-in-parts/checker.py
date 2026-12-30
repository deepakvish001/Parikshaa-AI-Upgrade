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
    """What the parts, the screen and a crash look like in the final minute, in exact numbers."""
    parts, readers = design["parts"], design["readers"]
    hold, refresh = design["hold_ms"], design["refresh_ms"]
    writes = Fraction(need["servers"] * 1000, hold) if hold > 0 else Fraction(need["votes"])
    write_busy = writes / parts * need["write_ms"]
    read_busy = Fraction(1000, refresh) * need["read_ms"]
    round_ms = -(-parts // readers) * need["read_ms"]
    return {
        "busy_ms": write_busy + read_busy,
        "age_ms": hold + refresh + round_ms,
        "lost": Fraction(need["votes"] * hold, 1000 * need["servers"]),
        "cost": parts * need["part_price"] + readers * need["reader_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"parts": (1, 100), "readers": (1, 20), "hold_ms": (0, 5000), "refresh_ms": (100, 10000)}
    if bad_design(design, limits) or design["hold_ms"] % 100 or design["refresh_ms"] % 100:
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("busy", m["busy_ms"] <= 700),
        ("age", m["age_ms"] <= need["max_age_ms"]),
        ("loss", m["lost"] <= need["max_loss"]),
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
