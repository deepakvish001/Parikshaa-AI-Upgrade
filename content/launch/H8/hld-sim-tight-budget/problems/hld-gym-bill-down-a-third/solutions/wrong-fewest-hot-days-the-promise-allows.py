import json


def trim(need):
    now = need["now"]
    old = simulate(need, now)["bill"]
    room = 70 * need["server_rps"]
    tries = {
        "busy_servers": [1 - (-need["busy_rate"] * 100 // room)],
        "quiet_servers": [1 - (-need["quiet_rate"] * 100 // room)],
        "hot_days": [days for days, percent in need["ages"] if 100 - percent <= need["slow_percent"]][:1],
        "backup_every": [need["lose_hours"]],
    }
    savings = []
    for name, values in tries.items():
        best = (0, name, now[name])
        for value in values:
            design = {**now, name: value}
            held = dict(report(need, design))
            if held.get("door") and held["photos"] and held["backups"]:
                best = max(best, (old - simulate(need, design)["bill"], name, value))
        savings.append(best)
    savings.sort(reverse=True)
    design = dict(now)
    for _, name, value in savings[:need["max_changes"]]:
        design[name] = value
    return design if all(ok for _, ok in report(need, design)) else None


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
    """The load on a server after one is lost (scaled), the slow opens and the month's bill. All whole numbers."""
    busy, quiet = design["busy_servers"], design["quiet_servers"]
    room = 70 * need["server_rps"]  # what one server may carry, times 100
    door = busy > 1 and quiet > 1
    door = door and need["busy_rate"] * 100 <= (busy - 1) * room and need["quiet_rate"] * 100 <= (quiet - 1) * room
    hot = min(design["hot_days"], need["kept_days"])
    slow = 100 - max(percent for days, percent in need["ages"] if days <= hot)
    hours = busy * need["busy_hours"] + quiet * (24 - need["busy_hours"])
    backups = -(-24 * need["backup_days"] // design["backup_every"])
    bill = hours * 30 * need["server_hour"]
    bill += need["gb_a_day"] * (hot * need["hot_gb"] + (need["kept_days"] - hot) * need["cold_gb"])
    bill += need["opens"] * slow // 100 * need["fetch"] + backups * need["backup_price"]
    return {"door": door, "slow": slow, "bill": bill}


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"busy_servers": (1, 500), "quiet_servers": (1, 500), "hot_days": (0, 365), "backup_every": (1, 24)}
    if bad_design(design, limits):
        return [("design", False)]
    m, now = simulate(need, design), need["now"]
    return [
        ("door", m["door"]),
        ("photos", m["slow"] <= need["slow_percent"]),
        ("backups", design["backup_every"] <= need["lose_hours"]),
        ("changes", sum(design[name] != now[name] for name in now) <= need["max_changes"]),
        ("cost", m["bill"] <= 2 * simulate(need, now)["bill"] // 3),
    ]


def main():
    for _ in range(int(input())):
        need = json.loads(input())
        design = trim(need)
        print(json.dumps(design))
        if design is None:
            print("no design")
        else:
            print(*[f"{name}:{'ok' if ok else 'fail'}" for name, ok in report(need, design)])


main()
