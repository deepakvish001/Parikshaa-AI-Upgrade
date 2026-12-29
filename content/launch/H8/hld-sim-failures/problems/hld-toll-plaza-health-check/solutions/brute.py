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
    """The plaza's servers with this design. Every value is an exact fraction."""
    servers, interval = design["servers"], design["interval_s"]
    timeout, threshold = design["timeout_s"], design["threshold"]
    miss = Fraction([bad for seconds, bad in need["misses"] if seconds <= timeout][-1], 1000)
    notice = interval * threshold + timeout  # it dies just after a good check
    lost = Fraction(need["rate"], servers) * notice
    checks = Fraction(need["lanes"], interval)  # a second, on each server
    alarms = servers * checks * 86400 * miss ** threshold
    load = Fraction(need["rate"], servers - 1) + checks
    cost = servers * (need["server_price"] + checks * need["check_price"])
    return {"notice": notice, "lost": lost, "alarms": alarms, "load": load, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"servers": (2, 200), "interval_s": (1, 30), "timeout_s": (1, 10), "threshold": (1, 8)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("lost", m["lost"] <= need["lost_limit"]),
        ("alarms", m["alarms"] <= need["alarms_a_day"]),
        ("load", m["load"] <= Fraction(70, 100) * need["server_rps"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    settings = [(i, t, h) for i in range(1, 31) for t in range(1, 11) for h in range(1, 9)]
    miss = {t: max(s * 10000 + bad for s, bad in need["misses"] if s <= t) % 10000 for t in range(1, 11)}
    for servers in range(2, min(200, need["budget"] // need["server_price"]) + 1):
        for i, t, h in settings:
            if need["rate"] * (i * h + t) > need["lost_limit"] * servers:
                continue
            if 10 * (need["rate"] * i + need["lanes"] * (servers - 1)) > 7 * need["server_rps"] * i * (servers - 1):
                continue
            design = {"servers": servers, "interval_s": i, "timeout_s": t, "threshold": h}
            if miss[t] ** h * servers * need["lanes"] * 86400 <= need["alarms_a_day"] * i * 1000 ** h:
                if all(ok for _, ok in report(need, design)):
                    return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
