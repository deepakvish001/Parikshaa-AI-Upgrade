import json


def plan(need):
    best = None
    held, answered = 0, 0
    for timeout, percent in need["answers"]:
        held += (percent - answered) * timeout
        answered = percent
        cut = Fraction(100 - percent, 100)
        call_ms = Fraction(held, 100) + cut * timeout
        calls = 0
        if timeout != need["answers"][-1][0]:
            continue
        for tries in range(1, 6):
            calls += cut ** (tries - 1)
            if (1 - cut**tries) * 10000 < need["paid_of_10000"] or need["payments"] * calls > need["bank_calls"]:
                continue
            for zones in range(2, 5):
                copy = (zones - 1) * need["copy_ms"]
                if copy + tries * timeout + (tries - 1) * need["gap_ms"] > need["wait_ms"]:
                    continue
                busy = need["payments"] * (copy + calls * call_ms) / 1000
                servers = max(1, -(-busy * 100 // (70 * (zones - 1) * need["workers"])))
                cost = zones * (need["zone_price"] + servers * need["server_price"])
                if servers <= 100 and (best is None or cost < best[0]):
                    best = (cost, {"zones": zones, "servers": servers, "timeout_ms": timeout, "tries": tries})
    if best is None or best[0] > need["budget"]:
        return None
    return best[1]


# ---- The simulator. The judge runs your design in the same one. ----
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


def main():
    for _ in range(int(input())):
        need = json.loads(input())
        design = plan(need)
        print(json.dumps(design))
        if design is None:
            print("no design")
        else:
            print(*[f"{name}:{'ok' if ok else 'fail'}" for name, ok in report(need, design)])


main()
