import json


def rule(need):
    best, choice = None, None
    for up in range(5, 101, 5):
        for down in range(0, 100, 5):
            for step in range(1, 11):
                design = {"up": up, "down": down, "step": step}
                day = simulate(need, design)
                if day["overload"] or day["turns"] > need["max_turns"]:
                    continue
                if best is None or day["cost"] < best:
                    best, choice = day["cost"], design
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
    """One day under this rule: the slots with overload, the turns and the bill."""
    up, down, step = design["up"], design["down"], design["step"]
    n, way, turns, overload, paid = need["start"], 0, 0, 0, 0
    last = len(need["load"]) - 1
    for i, load in enumerate(need["load"]):
        room = n * need["server_rps"]
        overload += load > room
        paid += n
        after = n
        if i < last and load * 100 > up * room:
            after = min(need["most"], n + step)
        elif i < last and load * 100 < down * room:
            after = max(need["least"], n - step)
        if after != n:
            now = 1 if after > n else -1
            turns += way == -now
            way = now
        n = after
    return {"overload": overload, "turns": turns, "cost": paid * need["price"]}


def report(need, design):
    """Each need with True when this rule holds it."""
    if bad_design(design, {"up": (5, 100), "down": (0, 95), "step": (1, 10)}) or design["up"] % 5 or design["down"] % 5:
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("overload", m["overload"] == 0),
        ("turns", m["turns"] <= need["max_turns"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def main():
    for _ in range(int(input())):
        need = json.loads(input())
        design = rule(need)
        print(json.dumps(design))
        if design is None:
            print("no design")
        else:
            print(*[f"{name}:{'ok' if ok else 'fail'}" for name, ok in report(need, design)])


main()
