import json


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


def first(need):
    for zones in range(1, 5):
        for timeout in range(100, 5001, 100):
            for tries in range(1, 6):
                for servers in range(1, 101):
                    design = {"zones": zones, "servers": servers, "timeout_ms": timeout, "tries": tries}
                    held = dict(report(need, design))
                    if all(held.values()):
                        return design
                    if not (held["paid"] and held["wait"] and held["bank"] and held["cost"]):
                        break  # more servers mend none of these
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
