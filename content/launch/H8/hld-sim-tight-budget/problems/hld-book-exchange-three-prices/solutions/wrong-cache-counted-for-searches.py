import json


def plan(need):
    best = None
    for size in range(len(need["machines"])):
        for gb, _ in need["hits"]:
            for replicas in range(21):
                design = {"size": size, "replicas": replicas, "cache_gb": gb}
                hit = max(p for g, p in need["hits"] if g <= gb)
                held = dict(report({**need, "searches": need["searches"] * (100 - hit) // 100}, design))
                if held["database"] and held["read_time"] and held["lag"]:
                    cost = simulate(need, design)["cost"]
                    if best is None or cost < best[0]:
                        best = (cost, design)
                    break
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
    """What the database does at the peak with this design. The numbers are exact fractions."""
    units, price = need["machines"][design["size"]]
    copies = 1 + design["replicas"]
    hit = max(percent for gb, percent in need["hits"] if gb <= design["cache_gb"])
    cached = Fraction(need["pages"] * hit, 100)
    writes = need["writes"] * need["write_units"]
    shared = need["pages"] - cached + need["searches"] * need["search_units"]
    busy = (shared / copies + writes) / units
    reads = need["pages"] + need["searches"]
    read_ms = None  # the copies cannot keep up
    if busy < 1:
        read_ms = 1 + (reads - cached) * need["db_ms"] / (1 - busy) / reads
    lag_ms = 0
    if copies > 1:
        lag_ms = Fraction(need["apply_ms"] * units, units - writes) if writes < units else None
    cost = copies * price + design["cache_gb"] * need["gb_price"]
    return {"busy": busy, "read_ms": read_ms, "lag_ms": lag_ms, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"size": (0, len(need["machines"]) - 1), "replicas": (0, 20), "cache_gb": (0, 512)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("database", m["busy"] <= Fraction(75, 100)),
        ("read_time", m["read_ms"] is not None and m["read_ms"] <= need["limit_ms"]),
        ("lag", m["lag_ms"] is not None and m["lag_ms"] <= need["lag_limit_ms"]),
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
