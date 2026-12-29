import json


def plan(need):
    rate, lanes = need["rate"], need["lanes"]
    best = None
    for timeout, miss in need["misses"]:
        for interval in range(1, 31):
            # room for requests on a server, in units of 1 / (100 * interval)
            room = 70 * need["server_rps"] * interval - 100 * lanes
            if room <= 0:
                continue
            for threshold in range(1, 9):
                notice = interval * threshold + timeout
                by_load = 1 + -(-rate * 100 * interval // room)
                by_loss = -(-rate * notice // need["lost_limit"])
                servers = max(2, by_load)
                if servers > 200 or by_loss > servers:
                    continue
                if servers * lanes * 86400 * miss ** threshold > need["alarms_a_day"] * interval * 1000 ** threshold:
                    continue
                cost = servers * (need["server_price"] + Fraction(lanes * need["check_price"], interval))
                if best is None or cost < best[0]:
                    best = (cost, {"servers": servers, "interval_s": interval, "timeout_s": timeout, "threshold": threshold})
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
