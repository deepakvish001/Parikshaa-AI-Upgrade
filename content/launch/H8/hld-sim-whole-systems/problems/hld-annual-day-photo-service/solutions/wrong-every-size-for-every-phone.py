import json


def plan(need):
    def keeps_up(resizers, sizes):
        speed, waiting = resizers * need["copies_hour"], 0
        for photos in need["uploads"]:
            waiting = max(0, waiting + photos * sizes - speed)
            if waiting > need["wait_hours"] * speed:
                return False
        return True

    views = [1000 * v for v in need["views"]]
    days, photos, all_views = len(views), sum(need["uploads"]), sum(views)
    best = None
    for sizes, (store_kb, view_kb) in list(enumerate(need["table"], 1))[3:]:
        if not keeps_up(300, sizes):
            continue
        low, high = 1, 300
        while low < high:
            mid = (low + high) // 2
            if keeps_up(mid, sizes):
                high = mid
            else:
                low = mid + 1
        for cdn in range(days + 1):
            rest = [v * (100 - need["cdn_percent"]) // 100 if d < cdn else v for d, v in enumerate(views)]
            if max(rest) * view_kb > need["origin_gb"] * 10**6:
                continue
            by_cdn = all_views - sum(rest)
            for hot in range(days + 1):
                cold = sum(rest[hot:])
                if (all_views - cold) * 100 < need["fast_percent"] * all_views:
                    continue
                # paise, times a million
                cost = low * need["resizer_price"] * 10**6
                cost += photos * store_kb * (hot * need["hot_price"] + (days - hot) * need["cold_price"])
                cost += by_cdn * view_kb * need["cdn_price"]
                cost += cold * view_kb * need["fetch_price"]
                if best is None or cost < best[0]:
                    best = (cost, {"resizers": low, "sizes": sizes, "hot_days": hot, "cdn_days": cdn})
    if best is None or best[0] > need["budget"] * 10**6:
        return None
    return best[1]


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
