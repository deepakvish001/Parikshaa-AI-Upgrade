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


def first(need):
    for servers in range(1, min(200, need["budget"] // need["server_price"]) + 1):
        for near in range(11):
            for far in range(11):
                design = {"near_cdn": near, "far_cdn": far, "servers": servers}
                if all(ok for _, ok in report(need, design)):
                    return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
