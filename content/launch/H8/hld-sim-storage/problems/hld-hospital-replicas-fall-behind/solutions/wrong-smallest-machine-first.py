import json


def plan(need):
    best = None
    write_work = need["writes"] * need["write_units"]
    fit = [i for i, (units, _) in enumerate(need["machines"]) if (need["desk"] + write_work) * 100 <= units * 70]
    for machine in sorted(fit, key=lambda i: need["machines"][i])[:1]:
        units, price = need["machines"][machine]
        for batch_ms in range(1, min(500, need["limit_ms"] - 1) + 1):
            replicas = fewest(need, units, batch_ms, write_work)
            if replicas is not None and (best is None or (1 + replicas) * price < best[0]):
                best = ((1 + replicas) * price, {"machine": machine, "replicas": replicas, "batch_ms": batch_ms})
    if best is None or best[0] > need["budget"]:
        return None
    return best[1]


def fewest(need, units, batch_ms, write_work):
    """The fewest replicas that hold with this wait between batches, or None. In whole numbers."""
    left_ms = need["limit_ms"] - batch_ms
    # the busiest a replica may be, as top / bottom: from apply / (1 - busy) <= left, and never above 80%
    top, bottom = left_ms - need["apply_ms"], left_ms
    if top * 100 > bottom * 80:
        top, bottom = 80, 100
    fixed = write_work * batch_ms + need["batch_units"] * 1000
    room = units * top * batch_ms - fixed * bottom
    if room <= 0:
        return None
    replicas = -(-need["lookups"] * bottom * batch_ms // room)
    return replicas if replicas <= 60 else None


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
