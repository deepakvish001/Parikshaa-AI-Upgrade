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


def first(need):
    top = need["max_age_ms"] // 100 * 100
    for readers in range(1, 21):
        for parts in range(1, 101):
            if parts * need["part_price"] + readers * need["reader_price"] > need["budget"]:
                break
            for refresh in range(100, min(top, 10000) + 1, 100):
                for hold in range(0, min(top, 5000) + 1, 100):
                    design = {"parts": parts, "readers": readers, "hold_ms": hold, "refresh_ms": refresh}
                    if all(ok for _, ok in report(need, design)):
                        return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
