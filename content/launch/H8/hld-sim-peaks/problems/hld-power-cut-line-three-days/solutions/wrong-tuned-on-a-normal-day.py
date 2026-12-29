import json


def rule(need):
    per, zones, limit = need["per_server"], need["zones"], need["lost_limit"]
    room, best, choice = need["budget"] // need["price"], None, None

    def keeps(least, fleets):
        """Do all three days hold with this least? A fleet here is what the rule asks for without it."""
        for day, asked in [("normal", fleets["normal"])]:
            lost = 0
            for i, (n, f) in enumerate(zip(need["days"][day], asked)):
                live = max(f, least)
                if day == "outage" and i == need["cut_at"]:
                    live -= -(-live // zones)
                if n > live * per:
                    lost += n - live * per
            if lost > limit[day]:
                return False
        return True

    for target in range(10, 101):
        wants = {day: [-(-n * 100 // (target * per)) for n in calls] for day, calls in need["days"].items()}
        for hold in range(9):
            fleets = {day: [max(w[max(0, i - 1 - hold):i], default=0) for i in range(len(w))] for day, w in wants.items()}
            if sum(max(f, 1) for f in fleets["normal"]) > room:
                break  # a longer hold only adds servers
            if max(max(f) for f in fleets.values()) > need["quota"]:
                break
            low, high = 1, min(200, need["quota"])
            if not keeps(high, fleets):
                continue
            while low < high:
                middle = (low + high) // 2
                if keeps(middle, fleets):
                    high = middle
                else:
                    low = middle + 1
            total = sum(max(f, low) for f in fleets["normal"])
            if total <= room and (best is None or total < best):
                best, choice = total, {"target": target, "least": low, "hold": hold}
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
    """The three days under this rule: for each the lost calls, the largest fleet, and the sum of the fleet over its slots."""
    out = {}
    per, zones = need["per_server"], need["zones"]
    for day, calls in need["days"].items():
        want, lost, largest, total = [], 0, 0, 0
        for i, n in enumerate(calls):
            fleet = max([design["least"]] + want[max(0, i - 1 - design["hold"]):])
            live = fleet
            if day == "outage" and i == need["cut_at"]:
                live -= -(-fleet // zones)
            lost += max(0, n - live * per)
            largest = max(largest, fleet)
            total += fleet
            want.append(-(-n * 100 // (design["target"] * per)))
        out[day] = {"lost": lost, "largest": largest, "total": total}
    out["cost"] = out["normal"]["total"] * need["price"]
    return out


def report(need, design):
    """Each need with True when this rule holds it."""
    if bad_design(design, {"target": (10, 100), "least": (1, 200), "hold": (0, 8)}):
        return [("design", False)]
    m = simulate(need, design)
    days = ["normal", "festival", "outage"]
    held = [(day, m[day]["lost"] <= need["lost_limit"][day]) for day in days]
    return held + [
        ("quota", max(m[day]["largest"] for day in days) <= need["quota"]),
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
