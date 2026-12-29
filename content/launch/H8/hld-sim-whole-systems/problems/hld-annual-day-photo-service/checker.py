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
    """The queue hour by hour, then the views day by day. Whole KB inside, exact GB and paise outside."""
    r, k = design["resizers"], design["sizes"]
    days = len(need["views"])
    hot, cdn = min(design["hot_days"], days), min(design["cdn_days"], days)
    store_kb, view_kb = need["table"][k - 1]
    speed = r * need["copies_hour"]
    waiting = most_waiting = 0
    for photos in need["uploads"]:
        waiting = max(0, waiting + photos * k - speed)
        most_waiting = max(most_waiting, waiting)
    by_cdn = by_hot = by_cold = most_origin = 0  # views
    for d, thousands in enumerate(need["views"]):
        edge = thousands * 10 * need["cdn_percent"] if d < cdn else 0
        rest = thousands * 1000 - edge
        by_cdn += edge
        by_hot += rest if d < hot else 0
        by_cold += rest if d >= hot else 0
        most_origin = max(most_origin, rest)
    kb_days = sum(need["uploads"]) * store_kb * (hot * need["hot_price"] + (days - hot) * need["cold_price"])
    traffic = by_cdn * view_kb * need["cdn_price"] + by_cold * view_kb * need["fetch_price"]
    return {
        "most_waiting": most_waiting,
        "origin_gb": Fraction(most_origin * view_kb, 10**6),
        "fast_views": by_cdn + by_hot,
        "views": by_cdn + by_hot + by_cold,
        "cost": r * need["resizer_price"] + Fraction(kb_days + traffic, 10**6),
    }


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"resizers": (1, 300), "sizes": (1, 4), "hot_days": (0, 14), "cdn_days": (0, 14)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("queue", m["most_waiting"] <= need["wait_hours"] * design["resizers"] * need["copies_hour"]),
        ("origin", m["origin_gb"] <= need["origin_gb"]),
        ("fast", m["fast_views"] * 100 >= need["fast_percent"] * m["views"]),
        ("cost", m["cost"] <= need["budget"]),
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
