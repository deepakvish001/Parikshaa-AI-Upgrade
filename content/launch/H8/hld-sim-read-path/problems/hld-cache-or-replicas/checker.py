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
    """What the site does at its peak with this design. The numbers are exact fractions."""
    servers, gb, replicas = design["servers"], design["cache_gb"], design["replicas"]
    hit = max(percent for size, percent in need["hits"] if size <= gb)
    from_cache = Fraction(need["reads"] * hit, 100)
    from_db = need["reads"] - from_cache
    server_busy = Fraction(need["reads"] + need["writes"], servers * need["server_rps"])
    db_busy = (from_db / max(1, replicas) + need["writes"]) / need["db_rps"]
    read_ms = None  # the database cannot keep up
    if db_busy < 1:
        read_ms = 2 + from_db * need["db_ms"] / (1 - db_busy) / need["reads"]
    cost = servers * need["server_price"] + gb * need["gb_price"] + replicas * need["replica_price"]
    return {"server_busy": server_busy, "db_busy": db_busy, "read_ms": read_ms, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"servers": (1, 500), "cache_gb": (0, 512), "replicas": (0, 50)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["server_busy"] <= Fraction(70, 100)),
        ("database", m["db_busy"] <= Fraction(80, 100)),
        ("read_time", m["read_ms"] is not None and m["read_ms"] <= need["limit_ms"]),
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
