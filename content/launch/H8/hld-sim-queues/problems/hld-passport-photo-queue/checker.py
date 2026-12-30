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
    """One day with these workers: the greatest age at a count, what is left at the end, and the price."""
    first, last = design["start"], design["start"] + need["shift"] - 1
    queue = deque()  # [slot, photos], the oldest in front
    oldest = 0
    for t, came in enumerate(need["arrivals"]):
        if came:
            queue.append([t, came])
        there = design["workers"] + (design["extra"] if first <= t <= last else 0)
        can = there * need["per_worker"]
        while queue and can:
            done = min(can, queue[0][1])
            can -= done
            queue[0][1] -= done
            if queue[0][1] == 0:
                queue.popleft()
        if queue:
            oldest = max(oldest, t - queue[0][0])
    cost = design["workers"] * need["worker_price"] + design["extra"] * need["extra_price"]
    return {"oldest": oldest, "left": sum(n for _, n in queue), "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"workers": (1, 60), "extra": (0, 60), "start": (0, 47)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("oldest", m["oldest"] <= need["limit"]),
        ("closing", m["left"] == 0),
        ("licences", design["workers"] + design["extra"] <= need["licences"]),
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
