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
    """The plaza's servers with this design. Every value is an exact fraction."""
    servers, interval = design["servers"], design["interval_s"]
    timeout, threshold = design["timeout_s"], design["threshold"]
    miss = Fraction([bad for seconds, bad in need["misses"] if seconds <= timeout][-1], 1000)
    notice = interval * threshold + timeout  # it dies just after a good check
    lost = Fraction(need["rate"], servers) * notice
    checks = Fraction(need["lanes"], interval)  # a second, on each server
    alarms = servers * checks * 86400 * miss ** threshold
    load = Fraction(need["rate"], servers - 1) + checks
    cost = servers * (need["server_price"] + checks * need["check_price"])
    return {"notice": notice, "lost": lost, "alarms": alarms, "load": load, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"servers": (2, 200), "interval_s": (1, 30), "timeout_s": (1, 10), "threshold": (1, 8)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("lost", m["lost"] <= need["lost_limit"]),
        ("alarms", m["alarms"] <= need["alarms_a_day"]),
        ("load", m["load"] <= Fraction(70, 100) * need["server_rps"]),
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
