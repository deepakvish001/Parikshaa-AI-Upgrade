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
    """The ledger with this design: copies left in the worst failure, load of a copy, wait of a write, price."""
    write, read = design["write"], design["read"]
    waits = sorted(need["ms"][s] for s in "abcdef" for _ in range(design[s]))
    copies = len(waits)
    fewest = min(sum(design[s] for s in "abcdef" if s not in down) for down in [[]] + need["failures"])
    load = Fraction(need["reads"] * read, copies) + need["writes"] if copies else None
    write_ms = waits[write - 1] if write <= copies else None  # it would wait for a copy that does not exist
    cost = sum(design[s] * need["price"][s] for s in "abcdef")
    return {"copies": copies, "fewest": fewest, "load": load, "write_ms": write_ms, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {s: (0, 2) for s in "abcdef"}
    if bad_design(design, {**limits, "write": (1, 12), "read": (1, 12)}):
        return [("design", False)]
    m = simulate(need, design)
    write, read = design["write"], design["read"]
    return [
        ("fresh", write + read > m["copies"] and 2 * write > m["copies"]),
        ("live", m["fewest"] >= write and m["fewest"] >= read),
        ("load", m["load"] is not None and m["load"] <= need["copy_rps"]),
        ("write_ms", m["write_ms"] is not None and m["write_ms"] <= need["limit_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    spreads = [[]]
    for _ in "abcdef":
        spreads = [old + [n] for old in spreads for n in range(3)]
    for counts in spreads:
        spread = dict(zip("abcdef", counts))
        if sum(n * need["price"][s] for s, n in spread.items()) > need["budget"]:
            continue
        for write in range(1, sum(counts) + 1):
            for read in range(1, sum(counts) + 1):
                design = {**spread, "write": write, "read": read}
                if all(ok for _, ok in report(need, design)):
                    return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
