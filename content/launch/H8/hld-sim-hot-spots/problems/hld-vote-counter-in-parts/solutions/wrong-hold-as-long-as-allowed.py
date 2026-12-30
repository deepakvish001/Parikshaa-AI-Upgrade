import json


def plan(need):
    # The longest hold a crash allows, rounded down to a step of 100.
    longest = min(5000, need["max_loss"] * 1000 * need["servers"] // need["votes"] // 100 * 100)
    for readers in range(1, 21):
        for parts in range(1, 101):
            if parts * need["part_price"] + readers * need["reader_price"] > need["budget"]:
                break
            left = need["max_age_ms"] - -(-parts // readers) * need["read_ms"]
            for hold in [min(longest, max(0, (left - 100) // 100 * 100))]:
                refresh = min(10000, (left - hold) // 100 * 100)  # all that the age still allows
                if refresh < 100:
                    break
                if fits(need, parts, hold, refresh):
                    return {"parts": parts, "readers": readers, "hold_ms": hold, "refresh_ms": refresh}
    return None


def fits(need, parts, hold, refresh):
    """At most 700 ms of work a second on a part? Whole numbers only: both sides are multiplied out."""
    sums, each = (need["servers"] * 1000, hold) if hold else (need["votes"], 1)
    writing = sums * need["write_ms"] * refresh
    reading = 1000 * need["read_ms"] * parts * each
    return writing + reading <= 700 * parts * each * refresh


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
    """What the parts, the screen and a crash look like in the final minute, in exact numbers."""
    parts, readers = design["parts"], design["readers"]
    hold, refresh = design["hold_ms"], design["refresh_ms"]
    writes = Fraction(need["servers"] * 1000, hold) if hold > 0 else Fraction(need["votes"])
    write_busy = writes / parts * need["write_ms"]
    read_busy = Fraction(1000, refresh) * need["read_ms"]
    round_ms = -(-parts // readers) * need["read_ms"]
    return {
        "busy_ms": write_busy + read_busy,
        "age_ms": hold + refresh + round_ms,
        "lost": Fraction(need["votes"] * hold, 1000 * need["servers"]),
        "cost": parts * need["part_price"] + readers * need["reader_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"parts": (1, 100), "readers": (1, 20), "hold_ms": (0, 5000), "refresh_ms": (100, 10000)}
    if bad_design(design, limits) or design["hold_ms"] % 100 or design["refresh_ms"] % 100:
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("busy", m["busy_ms"] <= 700),
        ("age", m["age_ms"] <= need["max_age_ms"]),
        ("loss", m["lost"] <= need["max_loss"]),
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
