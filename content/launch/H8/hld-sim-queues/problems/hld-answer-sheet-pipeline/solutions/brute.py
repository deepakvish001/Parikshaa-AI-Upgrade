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
    """One day in the centre: the fullest disk, the sheets left in the evening, the smallest team, the price."""
    scan, read, upload, move = design["scan"], design["read"], design["upload"], design["move"]
    paper = scanned = checked = fullest = 0  # `checked` is the read pile
    for t, came in enumerate(need["sheets"]):
        moved = move if t >= need["noon"] else 0
        scan_rate, read_rate, upload_rate = need["rates"][t]
        paper += came
        checked -= min(checked, max(0, upload + moved) * upload_rate)
        done = min(scanned, max(0, read - moved) * read_rate)
        scanned -= done
        checked += done
        done = min(paper, scan * scan_rate)
        paper -= done
        scanned += done
        fullest = max(fullest, scanned + checked)
    prices = need["prices"]
    cost = scan * prices[0] + read * prices[1] + upload * prices[2] + abs(move) * need["move_price"]
    return {"smallest": min(read - move, upload + move), "fullest": fullest, "left": paper + scanned + checked, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"scan": (1, 15), "read": (1, 15), "upload": (1, 15), "move": (-14, 14)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("staff", m["smallest"] >= 1),
        ("disk", m["fullest"] <= need["room"]),
        ("evening", m["left"] == 0),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    p, q, r = need["prices"]
    for scan in range(1, 16):
        for read in range(1, 16):
            for upload in range(1, 16):
                if scan * p + read * q + upload * r > need["budget"]:
                    break
                for move in range(1 - upload, read):
                    design = {"scan": scan, "read": read, "upload": upload, "move": move}
                    if all(ok for _, ok in report(need, design)):
                        return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
