import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import itertools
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


def cheapest(need):
    """The lowest bill of all designs that keep the promises with few enough changes."""
    now, room = need["now"], 70 * need["server_rps"]
    options = [
        {now["busy_servers"], (need["busy_rate"] * 100 + room - 1) // room + 1},
        {now["quiet_servers"], (need["quiet_rate"] * 100 + room - 1) // room + 1},
        {now["hot_days"]} | {d for d, p in need["ages"] if 100 - p <= need["slow_percent"]},
        {now["backup_every"], need["lose_hours"]},
    ]
    low = None
    for values in itertools.product(*options):
        design = dict(zip(("busy_servers", "quiet_servers", "hot_days", "backup_every"), values))
        if sum(design[k] != now[k] for k in now) <= need["max_changes"]:
            bill = simulate(need, design)["bill"]
            low = bill if low is None else min(low, bill)
    return low


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    rps = rng.choice([200, 400, 500] if small else [500, 800, 1500, 2500])
    kept = rng.randint(8, 14) if small else rng.choice([90, 180, 365])
    rows, day, pc = [[0, 0]], rng.randint(1, 2) if small else rng.choice([3, 7]), rng.randint(40, 70)
    while day <= kept and len(rows) < 7:
        rows.append([day, pc])
        day, pc = day * 2 + rng.randint(0, 1), pc + max(1, (100 - pc) // 2)
        if pc >= 100:
            break
    rate = rng.randint(100, 1000) if small else rng.randint(4000, 60000)
    quiet_rate = max(1, rate * rng.randint(5, 40) // 100)
    lose = rng.choice([4, 6, 8, 12, 24])
    room = 70 * rps
    least = -(-rate * 100 // room) + 1
    busy = min(8 if small else 500, least + rng.randint(0, 3) + (0 if kind == "photos" else least * rng.randint(0, 6) // 10))
    least_quiet = -(-quiet_rate * 100 // room) + 1
    quiet = busy if rng.random() < 0.6 else min(busy, least_quiet + rng.randint(0, 2))
    if quiet < least_quiet or busy < least:
        continue
    slow = rng.choice([10, 20, 30, 50, 70])
    fine = [d for d, p in rows if 100 - p <= slow]
    if not fine:
        continue
    cold = rng.randint(1, 3)
    need = {
        "busy_hours": rng.randint(4, 10), "busy_rate": rate, "quiet_rate": quiet_rate, "server_rps": rps,
        "gb_a_day": rng.randint(20, 400) if small else rng.randint(20, 150),
        "kept_days": kept, "opens": 100 * (rng.randint(1, 40) if small else rng.randint(5, 300)),
        "ages": rows, "slow_percent": slow, "backup_days": rng.choice([3, 7, 14, 30]), "lose_hours": lose,
        "server_hour": rng.randint(3, 20), "cold_gb": cold, "hot_gb": cold + rng.randint(4, 12),
        "fetch": rng.randint(20, 60) if kind == "fetch" else rng.randint(1, 20),
        "backup_price": rng.randint(20, 300) if small else rng.randint(200, 3000),
        "now": {
            "busy_servers": busy, "quiet_servers": quiet,
            "hot_days": kept if rng.random() < 0.7 else rng.choice(fine),
            "backup_every": rng.choice([1, 1, 2, 3, lose]),
        },
        "max_changes": rng.choice([1, 2, 2, 3, 3, 4]),
    }
    low = cheapest(need)
    budget = 2 * simulate(need, need["now"])["bill"] // 3
    wanted = rng.random() < 0.18
    if (budget < low <= budget * 1.1) if wanted else (budget * 0.92 <= low <= budget):
        print(json.dumps(need))
        made += 1
