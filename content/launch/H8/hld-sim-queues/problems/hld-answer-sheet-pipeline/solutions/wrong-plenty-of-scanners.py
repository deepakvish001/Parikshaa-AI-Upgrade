import json


def plan(need):
    slots, noon, prices = range(len(need["sheets"])), need["noon"], need["prices"]
    total = sum(need["sheets"])

    def stage(comes, people, later, which, same_slot):
        """What a stage hands on in each slot. Sheets of the same slot count only for the scanners."""
        pile, out = 0, []
        for t in slots:
            pile += comes[t] if same_slot else 0
            done = min(pile, (people if t < noon else later) * need["rates"][t][which])
            pile += -done if same_slot else comes[t] - done
            out.append(done)
        return out

    def holds(scanned, read, upload, move):
        out = stage(read, upload, upload + move, 2, False)
        disk = 0
        for t in slots:
            disk += scanned[t] - out[t]
            if disk > need["room"]:
                return False
        return sum(out) == total

    best, best_cost = None, need["budget"] + 1
    for scan in range(min(15, max(-(-c // r[0]) for c, r in zip(need["sheets"], need["rates"]))), 16):
        scanned = stage(need["sheets"], scan, scan, 0, True)
        if sum(scanned) < total:
            continue
        for reader in range(1, 16):
            for move in range(-14, reader):
                fixed = scan * prices[0] + reader * prices[1] + abs(move) * need["move_price"]
                low = max(1, 1 - move)
                high = min(15, (best_cost - 1 - fixed) // prices[2])  # more uploaders would not be cheaper than the best
                if low > high:
                    continue
                read = stage(scanned, reader, reader - move, 1, False)
                if sum(read) < total or not holds(scanned, read, high, move):
                    continue
                while low < high:
                    middle = (low + high) // 2
                    if holds(scanned, read, middle, move):
                        high = middle
                    else:
                        low = middle + 1
                best = {"scan": scan, "read": reader, "upload": low, "move": move}
                best_cost = fixed + low * prices[2]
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
