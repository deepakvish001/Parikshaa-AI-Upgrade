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
    """How busy both kinds of machine are, how far behind a replica is, and the price. Exact fractions."""
    units, price = need["machines"][design["machine"]]
    replicas, batch_ms = design["replicas"], design["batch_ms"]
    write_work = need["writes"] * need["write_units"]
    primary_busy = Fraction(need["desk"] + write_work, units)
    batch_work = Fraction(need["batch_units"] * 1000, batch_ms)
    replica_busy = (Fraction(need["lookups"], replicas) + write_work + batch_work) / units
    behind_ms = None  # the replica never catches up
    if replica_busy < 1:
        behind_ms = batch_ms + need["apply_ms"] / (1 - replica_busy)
    return {
        "primary_busy": primary_busy,
        "replica_busy": replica_busy,
        "behind_ms": behind_ms,
        "cost": (1 + replicas) * price,
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"machine": (0, len(need["machines"]) - 1), "replicas": (1, 60), "batch_ms": (1, 500)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("primary", m["primary_busy"] <= Fraction(70, 100)),
        ("replicas", m["replica_busy"] <= Fraction(80, 100)),
        ("behind", m["behind_ms"] is not None and m["behind_ms"] <= need["limit_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    for machine, (_, price) in enumerate(need["machines"]):
        for replicas in range(1, min(60, need["budget"] // price - 1) + 1):
            for batch_ms in range(1, min(500, need["limit_ms"]) + 1):
                design = {"machine": machine, "replicas": replicas, "batch_ms": batch_ms}
                if all(ok for _, ok in report(need, design)):
                    return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
