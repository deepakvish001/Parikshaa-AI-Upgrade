import json


def plan(need):
    def holds(near, far, servers):
        held = dict(report(need, {"near_cdn": near, "far_cdn": far, "servers": servers}))
        m = simulate(need, {"near_cdn": near, "far_cdn": far, "servers": servers})
        if not held["origin"]:
            return False
        a, b = need["near"]["rps"], need["far"]["rps"]
        return m["near_ms"] * a + m["far_ms"] * b <= need["near_limit_ms"] * a + need["far_limit_ms"] * b

    best = None
    for near in range(11):
        for far in range(11):
            low, high = 1, 200
            if not holds(near, far, high):
                continue
            while low < high:
                middle = (low + high) // 2
                if holds(near, far, middle):
                    high = middle
                else:
                    low = middle + 1
            design = {"near_cdn": near, "far_cdn": far, "servers": low}
            cost = simulate(need, design)["cost"]
            if best is None or cost < best[0]:
                best = (cost, design)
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
    """One second of the archive at its peak. The numbers are exact fractions."""
    cost, at_origin, parts = Fraction(design["servers"] * need["server_price"]), Fraction(0), []
    for name in ("near", "far"):
        region, share = need[name], Fraction(design[name + "_cdn"], 10)
        go_on = 1 - share * need["hit_percent"] / 100  # the part of the requests that reaches the origin
        at_origin += region["rps"] * go_on
        cost += region["rps"] * share * region["cdn_price"] / 1000
        parts.append((region, share, go_on))
    busy = at_origin / (design["servers"] * need["server_rps"])
    times = [None, None]  # the origin cannot keep up
    if busy < 1:
        wait = need["serve_ms"] / (1 - busy)
        times = [share * region["edge_ms"] + go_on * (region["origin_ms"] + wait) for region, share, go_on in parts]
    return {"at_origin": at_origin, "busy": busy, "near_ms": times[0], "far_ms": times[1], "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"near_cdn": (0, 10), "far_cdn": (0, 10), "servers": (1, 200)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("origin", m["busy"] <= Fraction(70, 100)),
        ("near_time", m["near_ms"] is not None and m["near_ms"] <= need["near_limit_ms"]),
        ("far_time", m["far_ms"] is not None and m["far_ms"] <= need["far_limit_ms"]),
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
