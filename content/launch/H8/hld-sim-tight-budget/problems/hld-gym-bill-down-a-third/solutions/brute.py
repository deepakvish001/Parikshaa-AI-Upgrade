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


def first(need):
    for every in range(1, 25):
        for days in sorted({*range(need["kept_days"] + 1), need["now"]["hot_days"]}):
            for quiet in range(1, 9):
                for busy in range(1, 9):
                    design = {"busy_servers": busy, "quiet_servers": quiet, "hot_days": days, "backup_every": every}
                    if sum(design[k] != need["now"][k] for k in design) > need["max_changes"]:
                        continue
                    if all(ok for _, ok in report(need, design)):
                        return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
