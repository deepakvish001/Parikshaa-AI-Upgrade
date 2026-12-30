import json
from itertools import product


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


def search(need):
    d, most = need["delay"], need["most"]
    best = None
    for end in product(range(1, most + 1), repeat=d):
        layer = {end: (0, [])}
        for h in range(24):
            after = {}
            for past, (paid, fleet) in layer.items():
                for n in range(1, min(most, past[-1] + need["most_new"]) + 1):
                    if need["orders"][h] * 100 > 70 * min(min(past), n) * need["server_rps"]:
                        continue
                    key = past[1:] + (n,)
                    if key not in after or paid + n < after[key][0]:
                        after[key] = (paid + n, fleet + [n])
            layer = after
        if end in layer and (best is None or layer[end][0] < best[0]):
            best = layer[end]
    if best is None or best[0] * need["price"] > need["budget"]:
        return None
    return best[1]


for _ in range(int(input())):
    design = search(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
