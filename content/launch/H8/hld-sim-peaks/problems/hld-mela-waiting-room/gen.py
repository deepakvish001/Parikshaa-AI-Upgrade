import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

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


def cheapest(need):
    """The fewest servers over every admission, with the needs for waiting and for inside; None if there is none."""
    best = None
    for admit in range(-(-sum(need["arrivals"]) // (len(need["arrivals"]) + need["wait_limit"])), min(2000, max(need["arrivals"])) + 1):
        m = simulate(need, {"admit": admit, "servers": 1})
        if m["wait"] <= need["wait_limit"] and m["inside"] <= need["inside_max"]:
            servers = -(-m["load"] * 100 // (80 * need["server_rpm"]))
            best = servers if best is None else min(best, servers)
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    first = rng.randint(40, 110) if small else rng.randint(2000, 9000)
    fades = kind != "polls" and rng.random() < 0.6
    first = first if fades else first // 3
    arrivals = [first * (1 if fades else rng.randint(1, 2))]
    for _ in range(rng.randint(2, 5) if small else rng.randint(6, 25)):
        arrivals.append(arrivals[-1] * (rng.randint(30, 90) if fades else rng.randint(80, 112)) // 100)
    if rng.random() < 0.4:
        arrivals[rng.randrange(1, len(arrivals))] += first // 2
    if sum(arrivals) > (260 if small else 30000):
        continue
    stay = rng.randint(1, 4) if small else rng.randint(2, 8)
    need = {
        "arrivals": arrivals, "stay": stay,
        "inside_calls": rng.randint(30, 120),
        "wait_calls": rng.randint(15, 60) if kind == "polls" else rng.randint(1, 12),
        "server_rpm": rng.choice([1000, 1500]) if small else rng.choice([12000, 30000, 60000]),
        "wait_limit": rng.randint(1, 6) if small else rng.randint(4, 25),
        "inside_max": 30000, "price": rng.randint(5, 90), "budget": 1,
    }
    if kind == "stalls" or rng.random() < 0.4:
        need["inside_max"] = max(1, first * stay * rng.randint(15, 60) // 100)
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.9:
            continue
        need["budget"] = 10**6
    elif low > 500:
        continue
    else:
        need["budget"] = low * need["price"]
        need["budget"] += -1 if low > 1 and rng.random() < 0.12 else need["budget"] * rng.choice([0, 0, 2, 4]) // 100
    print(json.dumps(need))
    made += 1
