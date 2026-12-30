import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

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


def cheapest(need):
    most, costs = {**need, "budget": 10**9}, []
    days = len(need["views"])
    for sizes in range(1, 5):
        low, high = 1, 301
        while low < high:
            mid = (low + high) // 2
            if report(most, {"resizers": min(mid, 300), "sizes": sizes, "hot_days": 0, "cdn_days": 0})[0][1]:
                high = mid
            else:
                low = mid + 1
        if low > 300 or not report(most, {"resizers": low, "sizes": sizes, "hot_days": 0, "cdn_days": 0})[0][1]:
            continue
        for hot in range(days + 1):
            for cdn in range(days + 1):
                design = {"resizers": low, "sizes": sizes, "hot_days": hot, "cdn_days": cdn}
                if all(ok for _, ok in report(most, design)):
                    costs.append(simulate(need, design)["cost"])
    return min(costs) if costs else None


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    hours = rng.randint(2, 5) if small else rng.randint(6, 24)
    top = rng.randint(1000, 8000) if small else rng.randint(20000, 120000)
    uploads = [top * rng.choice([2, 5, 10, 30, 60, 100]) // 100 for _ in range(hours)]
    days = rng.randint(2, 5) if small else rng.randint(5, 10)
    v = max(2, sum(uploads) * rng.randint(8, 60) // 1000)
    views = []
    for _ in range(days):
        views.append(min(20000, v))
        v = v * rng.randint(35, 80) // 100
    store, view, table = rng.randint(80, 200), rng.randint(300, 700), []
    for _ in range(4):
        table.append([store, view])
        store = store * rng.randint(125, 170) // 100
        view = view * rng.randint(55, 85) // 100
    peak = max(views) * table[rng.randint(0, 3)][1] // 1000
    need = {
        "uploads": uploads,
        "copies_hour": rng.choice([1000, 2000, 3000] if small else [4000, 6000, 9000]),
        "wait_hours": rng.choice([0, 1, 1, 2, 3]),
        "table": table,
        "views": views,
        "cdn_percent": rng.choice([60, 70, 80, 90]),
        "origin_gb": max(1, peak * rng.randint(15, 130) // 100),
        "fast_percent": rng.choice([0, 50, 80, 90, 95]),
        "resizer_price": rng.randint(200, 900) if small else rng.randint(1000, 6000),
        "hot_price": rng.randint(150, 500),
        "cold_price": rng.randint(20, 120),
        "cdn_price": rng.randint(40, 90) if kind == "dear" else rng.randint(8, 40),
        "fetch_price": rng.randint(30, 80) if kind == "fetch" else rng.randint(5, 40),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.8:
            continue
        need["budget"] = 60 * need["resizer_price"] if small else 10**7
    else:
        if small and low > 60 * need["resizer_price"]:
            continue
        none = rng.random() < 0.13 and low > 2
        up = -(-low // 1)
        need["budget"] = int(up - 1 if none else up + low * rng.choice([0, 0, 2, 4]) // 100)
    print(json.dumps(need))
    made += 1
