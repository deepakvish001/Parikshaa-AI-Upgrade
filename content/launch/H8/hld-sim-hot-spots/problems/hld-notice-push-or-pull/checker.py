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
    """The store, one opening of the app and the slowest push at the peak, in exact fractions."""
    line, workers, nodes = design["line"], design["workers"], design["nodes"]
    pushes, pulled, largest = Fraction(0), Fraction(0), 0
    for followers, accounts, posts in need["groups"]:
        if followers <= line:
            pushes += Fraction(followers * posts, 3600)
            largest = followers  # the sizes rise
        else:
            pulled += Fraction(followers * accounts, need["users"])
    busy = (pushes + need["opens"] * (1 + pulled)) / (nodes * need["node_ops"])
    open_ms = reach_s = None  # the store cannot keep up, or the workers cannot
    if busy < 1:
        open_ms = need["read_ms"] * (1 + pulled) / (1 - busy)
        rate = workers * 1000 * (1 - busy) / need["write_ms"]
        if largest == 0:
            reach_s = Fraction(0)
        elif rate > pushes:
            reach_s = largest / (rate - pushes)
    cost = workers * need["worker_price"] + nodes * need["node_price"]
    return {"busy": busy, "open_ms": open_ms, "reach_s": reach_s, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"line": (0, 10**7), "workers": (0, 500), "nodes": (1, 100)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("store", m["busy"] <= Fraction(70, 100)),
        ("open_time", m["open_ms"] is not None and m["open_ms"] <= need["open_ms"]),
        ("reach", m["reach_s"] is not None and m["reach_s"] <= need["reach_s"]),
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
