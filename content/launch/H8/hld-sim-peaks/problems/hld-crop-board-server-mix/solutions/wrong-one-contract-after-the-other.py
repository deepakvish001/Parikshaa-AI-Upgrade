import json


def mix(need):
    inside, outside = [], []
    for days, wanted in need["kinds"]:
        for h, servers in enumerate(wanted):
            (inside if need["open"] <= h < need["close"] else outside).append((days, servers))
    all_days = sum(days for days, _ in need["kinds"])

    def table(hours):
        """For k running servers: the extra server-hours of the season."""
        return [sum(days * (s - k) for days, s in hours if s > k) for k in range(601)]

    extra_in, extra_out = table(inside), table(outside)
    peak_in = max(s for _, s in inside)
    peak_out = max([s for _, s in outside], default=0)
    best, choice = None, None
    for full in range(max(0, peak_out - need["spare"]), 301):
        for market in range(max(0, peak_in - need["spare"] - full), 301):
            if full * need["full_deposit"] + market * need["market_deposit"] > need["cash"]:
                break
            cost = all_days * (full * need["full_price"] + market * need["market_price"])
            cost += (extra_out[full] + extra_in[full + market]) * need["hour_price"]
            if best is None or cost < best:
                best, choice = cost, {"full": full, "market": market}
    alone = [(all_days * f * need["full_price"] + (extra_out[f] + extra_in[f]) * need["hour_price"], f) for f in range(max(0, peak_out - need["spare"]), 301)]
    full = min(alone)[1]
    best = None
    for market in range(max(0, peak_in - need["spare"] - full), 301):
        cost = all_days * (full * need["full_price"] + market * need["market_price"])
        cost += (extra_out[full] + extra_in[full + market]) * need["hour_price"]
        if best is None or cost < best:
            best, choice = cost, {"full": full, "market": market}
    if best is None or best > need["budget"]:
        return None
    return choice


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
    """The season with these contracts: the most extra servers in an hour, the deposit and the bill."""
    full, market = design["full"], design["market"]
    most, hours, all_days = 0, 0, 0
    for days, wanted in need["kinds"]:
        all_days += days
        for h, servers in enumerate(wanted):
            running = full + (market if need["open"] <= h < need["close"] else 0)
            extra = max(0, servers - running)
            most = max(most, extra)
            hours += days * extra
    contracts = all_days * (full * need["full_price"] + market * need["market_price"])
    return {
        "extra": most,
        "deposit": full * need["full_deposit"] + market * need["market_deposit"],
        "cost": contracts + hours * need["hour_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"full": (0, 300), "market": (0, 300)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("never_short", m["extra"] <= need["spare"]),
        ("deposit", m["deposit"] <= need["cash"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def main():
    for _ in range(int(input())):
        need = json.loads(input())
        design = mix(need)
        print(json.dumps(design))
        if design is None:
            print("no design")
        else:
            print(*[f"{name}:{'ok' if ok else 'fail'}" for name, ok in report(need, design)])


main()
