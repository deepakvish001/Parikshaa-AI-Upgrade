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
    """One day in the centre: the fullest disk, the sheets left in the evening, the smallest team, the price."""
    scan, read, upload, move = design["scan"], design["read"], design["upload"], design["move"]
    paper = scanned = checked = fullest = 0  # `checked` is the read pile
    for t, came in enumerate(need["sheets"]):
        moved = move if t >= need["noon"] else 0
        scan_rate, read_rate, upload_rate = need["rates"][t]
        paper += came
        checked -= min(checked, max(0, upload + moved) * upload_rate)
        done = min(scanned, max(0, read - moved) * read_rate)
        scanned -= done
        checked += done
        done = min(paper, scan * scan_rate)
        paper -= done
        scanned += done
        fullest = max(fullest, scanned + checked)
    prices = need["prices"]
    cost = scan * prices[0] + read * prices[1] + upload * prices[2] + abs(move) * need["move_price"]
    return {"smallest": min(read - move, upload + move), "fullest": fullest, "left": paper + scanned + checked, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"scan": (1, 15), "read": (1, 15), "upload": (1, 15), "move": (-14, 14)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("staff", m["smallest"] >= 1),
        ("disk", m["fullest"] <= need["room"]),
        ("evening", m["left"] == 0),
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
