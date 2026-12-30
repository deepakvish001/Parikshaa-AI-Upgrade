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


from bisect import bisect_left


def spot(x):
    """The place of number x on the ring, 0 to 10006."""
    return (x * x * 31 + x * 97 + 13) % 10007


def loads(need, design, down=None):
    """The reads a second of every node, with node `down` out of the ring."""
    ring = {}
    for node in range(design["nodes"]):
        if node != down:
            for point in range(design["points"]):
                ring.setdefault(spot((node + 1) * 1009 + point * 97), node)  # the smaller node came first
    places = sorted(ring)
    load = [0] * design["nodes"]
    refresh = -(-need["apps"] // need["ttl_s"])  # reads a second of an item in the local layer
    for rank, (item, rps) in enumerate(need["items"]):
        at = bisect_left(places, spot(item)) % len(places)
        load[ring[places[at]]] += min(rps, refresh) if rank < design["local"] else rps
    return load


def simulate(need, design):
    """The busiest node on a normal evening, and the busiest one after the worst single failure."""
    nodes = design["nodes"]
    worst = None  # with one node, nobody is left
    if nodes > 1:
        worst = max(max(loads(need, design, down)) for down in range(nodes))
    return {
        "busiest": max(loads(need, design)),
        "worst": worst,
        "table": nodes * design["points"],
        "cost": nodes * need["node_price"] + need["apps"] * design["local"] * need["local_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"nodes": (1, 12), "points": (1, 40), "local": (0, 20)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("load", m["busiest"] * 100 <= 70 * need["node_rps"]),
        ("one_down", m["worst"] is not None and m["worst"] * 100 <= 95 * need["node_rps"]),
        ("table", m["table"] <= need["max_points"]),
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
