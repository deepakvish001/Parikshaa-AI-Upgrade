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
    """The minute in which booking opens, in exact fractions."""
    servers, pool, cache = design["servers"], design["pool"], design["cache_s"]
    replicas, cores = design["replicas"], design["cores"]
    reads = Fraction(need["views"])
    if cache:
        reads = min(reads, Fraction(servers * need["pages"], cache))
    booking_work = need["bookings"] * need["write_ms"]
    # the machines with the reads are the busiest: the replicas, or the primary when it is alone
    work = booking_work + reads * need["read_ms"] / max(1, replicas)
    return {
        "server_busy": Fraction(need["views"] + need["bookings"], servers * need["server_rps"]),
        "open": servers * pool,
        "allowed": cores * need["core_conns"],
        "pool_busy": Fraction(booking_work, 1000 * servers * pool),
        "db_busy": work / (1000 * cores),
        "cost": servers * need["server_price"] + (1 + replicas) * cores * cores * need["core_price"],
        "changes": sum(design[name] != need["design"][name] for name in design),
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"servers": (1, 60), "pool": (1, 50), "cache_s": (0, need["fresh_s"]), "replicas": (0, 8), "cores": (1, 64)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["server_busy"] <= Fraction(75, 100)),
        ("connections", m["open"] <= m["allowed"] and m["pool_busy"] <= Fraction(80, 100)),
        ("database", m["db_busy"] <= Fraction(70, 100)),
        ("cost", m["cost"] <= need["budget"]),
        ("changes", m["changes"] <= 3),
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
