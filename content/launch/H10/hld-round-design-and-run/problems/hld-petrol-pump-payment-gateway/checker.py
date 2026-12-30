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
    """The gateway at its peak with one zone down, in exact fractions. A busy of None means that no zone is left."""
    zones, timeout, tries = design["zones"], design["timeout_ms"], design["tries"]
    held, answered = 0, 0
    for ms, percent in need["answers"]:
        if ms <= timeout:
            held += (percent - answered) * ms
            answered = percent
    cut = Fraction(100 - answered, 100)
    call_ms = Fraction(held, 100) + cut * timeout
    calls = sum(cut**k for k in range(tries))
    copy = (zones - 1) * need["copy_ms"]
    busy = Fraction(need["payments"], 1000) * (copy + calls * call_ms)
    left = (zones - 1) * design["servers"] * need["workers"]
    return {
        "paid": 1 - cut**tries,
        "wait_ms": copy + tries * timeout + (tries - 1) * need["gap_ms"],
        "bank_calls": need["payments"] * calls,
        "worker_busy": busy / left if left else None,
        "cost": zones * (need["zone_price"] + design["servers"] * need["server_price"]),
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"zones": (1, 4), "servers": (1, 100), "timeout_ms": (100, 5000), "tries": (1, 5)}
    if bad_design(design, limits) or design["timeout_ms"] % 100:
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("paid", m["paid"] * 10000 >= need["paid_of_10000"]),
        ("wait", m["wait_ms"] <= need["wait_ms"]),
        ("bank", m["bank_calls"] <= need["bank_calls"]),
        ("workers", m["worker_busy"] is not None and m["worker_busy"] <= Fraction(70, 100)),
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
