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
    """The rush with this waiting room: the longest wait, the most people inside, the highest load of a minute."""
    admit, stay, arrivals = design["admit"], need["stay"], need["arrivals"]
    line = []  # [minute they came, how many are left]
    went, waiting, inside = [], 0, 0
    longest = most_inside = load = minute = first = 0
    while minute < len(arrivals) or waiting:
        if minute < len(arrivals) and arrivals[minute]:
            line.append([minute, arrivals[minute]])
            waiting += arrivals[minute]
        go = min(admit, waiting)
        waiting -= go
        went.append(go)
        inside += go - (went[minute - stay] if minute >= stay else 0)
        while go:
            longest = max(longest, minute - line[first][0])
            take = min(go, line[first][1])
            line[first][1] -= take
            go -= take
            first += line[first][1] == 0
        most_inside = max(most_inside, inside)
        load = max(load, inside * need["inside_calls"] + waiting * need["wait_calls"])
        minute += 1
    return {"wait": longest, "inside": most_inside, "load": load, "cost": design["servers"] * need["price"]}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"admit": (1, 2000), "servers": (1, 500)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("wait", m["wait"] <= need["wait_limit"]),
        ("inside", m["inside"] <= need["inside_max"]),
        ("servers", m["load"] * 100 <= 80 * design["servers"] * need["server_rpm"]),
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
