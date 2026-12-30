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
    """One day under this rule: the slots with overload, the turns and the bill."""
    up, down, step = design["up"], design["down"], design["step"]
    n, way, turns, overload, paid = need["start"], 0, 0, 0, 0
    last = len(need["load"]) - 1
    for i, load in enumerate(need["load"]):
        room = n * need["server_rps"]
        overload += load > room
        paid += n
        after = n
        if i < last and load * 100 > up * room:
            after = min(need["most"], n + step)
        elif i < last and load * 100 < down * room:
            after = max(need["least"], n - step)
        if after != n:
            now = 1 if after > n else -1
            turns += way == -now
            way = now
        n = after
    return {"overload": overload, "turns": turns, "cost": paid * need["price"]}


def report(need, design):
    """Each need with True when this rule holds it."""
    if bad_design(design, {"up": (5, 100), "down": (0, 95), "step": (1, 10)}) or design["up"] % 5 or design["down"] % 5:
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("overload", m["overload"] == 0),
        ("turns", m["turns"] <= need["max_turns"]),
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
