# Any design that holds every need is right: the simulator says so, not the reference's design.
# The program prints two lines for each case, the design as JSON (null when there is none) and what it says of the needs;
# only the design counts here, and it is run again.
import json
import sys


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


def fail(why):
    print(why)
    sys.exit(1)


needs = [json.loads(x) for x in open(sys.argv[1]).read().split("\n")[1:] if x.strip()]
wanted = [x for x in open(sys.argv[2]).read().split("\n") if x.strip()]
said = [x for x in open(sys.argv[3]).read().split("\n") if x.strip()]
if len(said) != 2 * len(needs):
    fail(f"two lines for each case: {2 * len(needs)}, not {len(said)}")
for i, need in enumerate(needs):
    try:
        design = json.loads(said[2 * i])
    except ValueError:
        fail(f"case {i + 1}: the design is not JSON")
    possible = json.loads(wanted[2 * i]) is not None
    if design is None:
        if possible:
            fail(f"case {i + 1}: a design exists")
        continue
    try:
        broken = [name for name, ok in report(need, design) if not ok]
    except Exception as e:
        fail(f"case {i + 1}: the simulator cannot run this design ({type(e).__name__})")
    if broken:
        fail(f"case {i + 1}: does not hold: {', '.join(broken)}")
    if not possible:
        fail(f"case {i + 1}: this design holds and the reference found none: tell us")
