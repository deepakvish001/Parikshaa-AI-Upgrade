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


from collections import deque


def simulate(need, design):
    """The whole morning with this design: the slowest urgent report, the slowest piece, and the price."""
    lone, free, size = design["urgent_only"], design["shared"], design["piece"]
    whole, rest = divmod(need["bulk_work"], size)
    pieces = [size] * whole + [rest] * (rest > 0)
    urgent, bulk = deque(), deque()  # minutes of arrival; (minute of arrival, length)
    back = {}  # minute: shared workers who are free again then
    slow_urgent = slow_bulk = minute = 0
    while minute < len(need["arrivals"]) or urgent or bulk:
        free += back.pop(minute, 0)
        if minute < len(need["arrivals"]):
            reports, bundles = need["arrivals"][minute]
            urgent.extend([minute] * reports)
            bulk.extend([(minute, length) for length in pieces] * bundles)
        taken = min(len(urgent), lone + free)
        for _ in range(taken):
            slow_urgent = max(slow_urgent, minute + 1 - urgent.popleft())
        helping = max(0, taken - lone)  # shared workers on urgent reports
        free -= helping
        back[minute + 1] = back.get(minute + 1, 0) + helping
        while free and bulk:
            came, length = bulk.popleft()
            done = minute + need["open_time"] + length
            free -= 1
            back[done] = back.get(done, 0) + 1
            slow_bulk = max(slow_bulk, done - came)
        minute += 1
    cost = design["urgent_only"] * need["urgent_price"] + design["shared"] * need["shared_price"]
    return {"urgent": slow_urgent, "bulk": slow_bulk, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"urgent_only": (0, 30), "shared": (1, 30), "piece": (1, 30)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("urgent", m["urgent"] <= need["urgent_limit"]),
        ("bulk", m["bulk"] <= need["bulk_limit"]),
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
