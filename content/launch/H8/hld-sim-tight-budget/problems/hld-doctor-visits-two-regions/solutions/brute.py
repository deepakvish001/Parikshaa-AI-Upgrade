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
    """How busy each region is, the time of a visit of each group (None: not served) and the cost."""
    servers, sent = [design["north"], design["south"]], [design["group_1"], design["group_2"], design["group_3"]]
    a_visit = need["calls"] + (0 if design["cdn"] else need["files"])
    busy = []
    for region in (0, 1):
        load = sum(g["visits"] * a_visit for g, r in zip(need["groups"], sent) if r == region)
        room = servers[region] * need["server_rps"]
        busy.append(Fraction(load, room) if room else Fraction(1 if load else 0))
    times = []
    for g, region in zip(need["groups"], sent):
        if busy[region] >= 1:
            times.append(None)
            continue
        trip = g["south"] if region else g["north"]
        ms = need["file_trips"] * (g["edge"] if design["cdn"] else trip) + need["call_trips"] * trip
        ms += need["work_ms"] / (1 - busy[region])
        if region != design["home"]:
            ms += need["home_trips"] * need["between_ms"]
        times.append(ms)
    opened = sum(1 for region in (0, 1) if servers[region] or design["home"] == region)
    cost = sum(servers) * need["server_price"] + opened * need["region_price"] + design["cdn"] * need["cdn_price"]
    return {"busy": busy, "times": times, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"home": (0, 1), "cdn": (0, 1), "north": (0, 100), "south": (0, 100)}
    limits.update({"group_1": (0, 1), "group_2": (0, 1), "group_3": (0, 1)})
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    held = [ms is not None and ms <= g["limit_ms"] for ms, g in zip(m["times"], need["groups"])]
    return [
        ("group_1", held[0]),
        ("group_2", held[1]),
        ("group_3", held[2]),
        ("busy", max(m["busy"]) <= Fraction(70, 100)),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    top = min(100, need["budget"] // need["server_price"])
    for north in range(top + 1):
        for south in range(top + 1 - north):
            for bits in range(32):
                home, cdn, a, b, c = [bits >> k & 1 for k in range(5)]
                design = {"home": home, "cdn": cdn, "north": north, "south": south, "group_1": a, "group_2": b, "group_3": c}
                if all(ok for _, ok in report(need, design)):
                    return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
