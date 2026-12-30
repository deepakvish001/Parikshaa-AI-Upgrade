import json


def plan(need):
    wanted = [max(1, -(-o * 100 // (70 * need["server_rps"]))) for o in need["orders"]]
    ahead = range(need["delay"] + 1)
    fleet = [max(wanted[min(h + k, 23)] for k in ahead) for h in range(24)]
    for step in reversed(range(48)):
        h = step % 24
        fleet[h] = max(fleet[h], fleet[(h + 1) % 24] - need["most_new"])
    if max(fleet) > need["most"] or sum(fleet) * need["price"] > need["budget"]:
        return None
    return fleet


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
    """A day of the app with this plan. design[-1] is hour 23, the hour before hour 0."""
    ready = [min(design[h - back] for back in range(need["delay"] + 1)) for h in range(24)]
    return {
        "ready": ready,
        "starts": max(design[h] - design[h - 1] for h in range(24)),
        "most": max(design),
        "cost": sum(design) * need["price"],
    }


def report(need, design):
    """Each need with True when this plan holds it."""
    if not isinstance(design, list) or len(design) != 24 or any(type(n) is not int or not 1 <= n <= 500 for n in design):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("load", all(o * 100 <= 70 * r * need["server_rps"] for o, r in zip(need["orders"], m["ready"]))),
        ("starts", m["starts"] <= need["most_new"]),
        ("most", m["most"] <= need["most"]),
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
