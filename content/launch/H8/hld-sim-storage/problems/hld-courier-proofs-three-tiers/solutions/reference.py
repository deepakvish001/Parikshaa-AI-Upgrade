import json


def plan(need):
    keep, gb = need["keep_days"], need["gb_day"]
    below = [0]  # below[a]: reads a day of all ages under a
    for age in range(keep):
        below.append(below[-1] + [count for start, count in need["reads"] if start <= age][-1])
    total = below[keep]
    ms, price, fee = need["read_ms"], need["price"], need["fee"]
    best = None
    for hot in range(min(keep, need["hot_room"] // gb) + 1):
        if below[hot] * 100 < need["hot_percent"] * total:
            continue
        for warm in range(keep - hot + 1):
            in_warm = below[hot + warm] - below[hot]
            in_cold = total - below[hot + warm]
            if below[hot] * ms[0] + in_warm * ms[1] + in_cold * ms[2] > need["limit_ms"] * total:
                continue
            billed = max(warm, need["warm_min"]) if warm else 0
            storage = gb * (hot * price[0] + billed * price[1] + (keep - hot - warm) * price[2])
            cost = storage + 30 * (below[hot] * fee[0] + in_warm * fee[1] + in_cold * fee[2])
            if best is None or cost < best[0]:
                best = (cost, {"hot_days": hot, "warm_days": warm})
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
    """One normal day: which age lies where, who reads it, and the bill of a month."""
    days, reads = [0, 0, 0], [0, 0, 0]
    for age in range(need["keep_days"]):
        if age < design["hot_days"]:
            tier = 0
        elif age < design["hot_days"] + design["warm_days"]:
            tier = 1
        else:
            tier = 2
        days[tier] += 1
        reads[tier] += [count for start, count in need["reads"] if start <= age][-1]
    billed = [days[0], max(days[1], need["warm_min"]) if days[1] else 0, days[2]]
    storage = sum(need["gb_day"] * d * p for d, p in zip(billed, need["price"]))
    fees = 30 * sum(r * f for r, f in zip(reads, need["fee"]))
    return {
        "hot_gb": need["gb_day"] * days[0],
        "hot_share": Fraction(reads[0], sum(reads)),
        "mean_ms": Fraction(sum(r * ms for r, ms in zip(reads, need["read_ms"])), sum(reads)),
        "cost": storage + fees,
    }


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"hot_days": (0, 180), "warm_days": (0, 180)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("room", m["hot_gb"] <= need["hot_room"]),
        ("hot_reads", m["hot_share"] >= Fraction(need["hot_percent"], 100)),
        ("read_time", m["mean_ms"] <= need["limit_ms"]),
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
