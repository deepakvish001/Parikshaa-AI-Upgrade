import json


def plan(need):
    people, best = sum(need["arrivals"]), None
    minutes = len(need["arrivals"]) + need["wait_limit"]
    slowest = -(-people // minutes)  # with fewer a minute, somebody waits too long
    fastest = max(need["arrivals"])  # with more, the line is empty all the same
    for admit in range(slowest, min(2000, fastest) + 1):
        rush = simulate({**need, "wait_calls": 0}, {"admit": admit, "servers": 1})
        if rush["wait"] > need["wait_limit"] or rush["inside"] > need["inside_max"]:
            continue
        servers = -(-rush["load"] * 100 // (80 * need["server_rpm"]))
        if best is None or servers < best["servers"]:
            best = {"admit": admit, "servers": servers}
    if best is None or best["servers"] > 500 or best["servers"] * need["price"] > need["budget"]:
        return None
    return best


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
    """The rush with this waiting room: the longest wait, the most people inside, the highest load of a minute."""
    admit, stay, arrivals = design["admit"], need["stay"], need["arrivals"]
    line = []  # [minute they came, how many are left]
    went, waiting, inside = [], 0, 0
    longest = most_inside = load = minute = first = 0
    while minute < len(arrivals) or waiting:
        if minute < len(arrivals) and arrivals[minute]:
            line.append([minute, arrivals[minute]])
            waiting += arrivals[minute]
        go = min(admit, waiting)
        waiting -= go
        went.append(go)
        inside += go - (went[minute - stay] if minute >= stay else 0)
        while go:
            longest = max(longest, minute - line[first][0])
            take = min(go, line[first][1])
            line[first][1] -= take
            go -= take
            first += line[first][1] == 0
        most_inside = max(most_inside, inside)
        load = max(load, inside * need["inside_calls"] + waiting * need["wait_calls"])
        minute += 1
    return {"wait": longest, "inside": most_inside, "load": load, "cost": design["servers"] * need["price"]}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"admit": (1, 2000), "servers": (1, 500)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("wait", m["wait"] <= need["wait_limit"]),
        ("inside", m["inside"] <= need["inside_max"]),
        ("servers", m["load"] * 100 <= 80 * design["servers"] * need["server_rpm"]),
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
