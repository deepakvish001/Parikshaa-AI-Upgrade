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
    """How busy both kinds of machine are, how far behind a replica is, and the price. Exact fractions."""
    units, price = need["machines"][design["machine"]]
    replicas, batch_ms = design["replicas"], design["batch_ms"]
    write_work = need["writes"] * need["write_units"]
    primary_busy = Fraction(need["desk"] + write_work, units)
    batch_work = Fraction(need["batch_units"] * 1000, batch_ms)
    replica_busy = (Fraction(need["lookups"], replicas) + write_work + batch_work) / units
    behind_ms = None  # the replica never catches up
    if replica_busy < 1:
        behind_ms = batch_ms + need["apply_ms"] / (1 - replica_busy)
    return {
        "primary_busy": primary_busy,
        "replica_busy": replica_busy,
        "behind_ms": behind_ms,
        "cost": (1 + replicas) * price,
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"machine": (0, len(need["machines"]) - 1), "replicas": (1, 60), "batch_ms": (1, 500)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("primary", m["primary_busy"] <= Fraction(70, 100)),
        ("replicas", m["replica_busy"] <= Fraction(80, 100)),
        ("behind", m["behind_ms"] is not None and m["behind_ms"] <= need["limit_ms"]),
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
