import json


def plan(need):
    best = None
    price, ms = need["price"], need["ms"]
    for code in range(1, 3 ** 6):
        spread = {s: code // 3 ** i % 3 for i, s in enumerate("abcdef")}
        cost = sum(spread[s] * price[s] for s in "abcdef")
        if cost > need["budget"] or (best and cost >= best[0]):
            continue
        copies = sum(spread.values())
        if max(spread.values()) > 1:
            continue
        fewest = copies - max(sum(spread[s] for s in down) for down in need["failures"])
        waits = sorted(ms[s] for s in "abcdef" for _ in range(spread[s]))
        for write in range(copies // 2 + 1, fewest + 1):
            read = copies + 1 - write
            light = need["reads"] * read <= (need["copy_rps"] - need["writes"]) * copies
            if read <= fewest and light and waits[write - 1] <= need["limit_ms"]:
                best = (cost, {**spread, "write": write, "read": read})
                break
    return best[1] if best else None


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
