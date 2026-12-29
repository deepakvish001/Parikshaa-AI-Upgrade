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


def first(need):
    days = len(need["views"])
    for resizers in range(1, min(300, need["budget"] // need["resizer_price"]) + 1):
        for sizes in range(1, 5):
            for hot in range(days + 1):
                for cdn in range(days + 1):
                    design = {"resizers": resizers, "sizes": sizes, "hot_days": hot, "cdn_days": cdn}
                    held = report(need, design)
                    if not held[0][1]:
                        break  # the queue does not look at the CDN
                    if all(ok for _, ok in held):
                        return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
