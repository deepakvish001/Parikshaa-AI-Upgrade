import json


def plan(need):
    online, copies = need["online"], need["safe"] + 1
    best = None
    for zones in range(max(2, copies), 6):
        left = zones - 1
        for kind, (people, joins, price) in enumerate(need["kinds"]):
            room = -(-online // (left * people))
            back = -(-online // (zones * left * joins * need["back_s"]))
            servers = max(room, back)
            storm = left * servers * joins
            requests = need["messages"] * min(copies, left) + storm * need["history"]
            stores = max(1, -(-requests * 100 // (80 * left * need["store_ops"])))
            if servers > 100 or stores > 100:
                continue
            zone = need["zone_price"] + servers * price + stores * need["store_price"]
            cost = zones * zone + copies * need["copy_price"]
            part = zones * servers * price
            if best is None or part < best[0]:
                best = (part, {"zones": zones, "kind": kind, "servers": servers, "stores": stores, "copies": copies}, cost)
    if best is None or best[2] > need["budget"]:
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
    """The peak just after one zone has died. The numbers are exact."""
    zones, servers, copies = design["zones"], design["servers"], design["copies"]
    people, joins, price = need["kinds"][design["kind"]]
    left = zones - 1
    storm = left * servers * joins  # people let in each second
    requests = need["messages"] * min(copies, left) + storm * need["history"]
    zone = need["zone_price"] + servers * price + design["stores"] * need["store_price"]
    return {
        "room_for": left * servers * people,
        "back_after": Fraction(need["online"], zones * storm),
        "store_busy": Fraction(requests, left * design["stores"] * need["store_ops"]),
        "copies_left": copies - 1,
        "cost": zones * zone + copies * need["copy_price"],
    }


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"zones": (2, 5), "kind": (0, 2), "servers": (1, 100), "stores": (1, 100), "copies": (1, 5)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("room", m["room_for"] >= need["online"]),
        ("back", m["back_after"] <= need["back_s"]),
        ("store", m["store_busy"] <= Fraction(80, 100)),
        ("safe", design["copies"] <= design["zones"] and m["copies_left"] >= need["safe"]),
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
