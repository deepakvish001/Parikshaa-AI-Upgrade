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
    """Both hours with this design. Every value is an exact fraction."""
    timeout, tries, workers = design["timeout_s"], design["tries"], design["workers"]
    hours = {}
    for hour, rows in need["answers"].items():
        fail = 1 - Fraction(sum(percent for seconds, percent in rows if seconds <= timeout), 100)
        held = fail * timeout + Fraction(sum(s * percent for s, percent in rows if s <= timeout), 100)
        calls = sum(fail ** i for i in range(tries))  # the mean number of tries of one renewal
        hours[hour] = {
            "success": 1 - fail ** tries,
            "office": need["renewals"] * calls,
            "busy": need["renewals"] * calls * held,
        }
    return {"hours": hours, "wait": tries * timeout, "cost": workers * need["worker_price"]}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"timeout_s": (1, 60), "tries": (1, 6), "workers": (1, 5000)}):
        return [("design", False)]
    m = simulate(need, design)
    hours = m["hours"]
    return [
        ("success", all(hours[h]["success"] >= Fraction(need["success"][h], 100) for h in hours)),
        ("wait", m["wait"] <= need["wait_s"]),
        ("office", all(hours[h]["office"] <= need["office_rps"] for h in hours)),
        ("workers", all(hours[h]["busy"] <= design["workers"] * Fraction(80, 100) for h in hours)),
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
