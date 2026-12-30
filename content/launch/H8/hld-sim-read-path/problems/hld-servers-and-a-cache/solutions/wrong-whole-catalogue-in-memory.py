import json


def plan(need):
    best = None
    whole = -(-sum(titles for titles, _ in need["shelves"]) // need["titles_per_gb"])
    for gb in [min(256, whole)]:
        m = simulate(need, {"servers": 1, "cache_gb": gb})
        if m["misses"] > need["db_limit"]:
            continue
        servers = -(-m["work_ms"] // 2800)  # 70% of 4000 ms
        if servers > 200:
            continue
        cost = servers * need["server_price"] + gb * need["gb_price"]
        if best is None or cost < best[0]:
            best = (cost, {"servers": servers, "cache_gb": gb})
    if best is None or best[0] > need["budget"]:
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
    """One second of the catalogue at its peak. The numbers are exact fractions."""
    room = design["cache_gb"] * need["titles_per_gb"]  # titles that still fit in the cache
    hits, reads_all = Fraction(0), 0
    for titles, reads in need["shelves"]:
        cached = min(room, titles)
        hits += Fraction(reads * cached, titles)
        room -= cached
        reads_all += reads
    misses = reads_all - hits
    work_ms = hits * need["hit_ms"] + misses * need["miss_ms"]
    busy = work_ms / (design["servers"] * 4000)
    cost = design["servers"] * need["server_price"] + design["cache_gb"] * need["gb_price"]
    return {"hits": hits, "misses": misses, "work_ms": work_ms, "busy": busy, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"servers": (1, 200), "cache_gb": (0, 256)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("servers", m["busy"] <= Fraction(70, 100)),
        ("database", m["misses"] <= need["db_limit"]),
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
