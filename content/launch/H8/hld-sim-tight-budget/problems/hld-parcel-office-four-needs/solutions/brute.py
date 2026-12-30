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
    """What one machine does with its scans, what a power cut takes, the room and the cost. Exact numbers."""
    machines, batch = design["machines"], design["batch"]
    left, us = need["zips"][design["zip"]]
    work = batch * (need["scan_us"] + us) + need["batch_us"]  # microseconds for one batch
    load, room = need["scans"] * work, machines * batch * 10**6
    fresh_us = None  # the machine cannot keep up
    if load < room:
        fill = Fraction((batch - 1) * machines * 10**6, need["scans"])
        fresh_us = fill + Fraction(work * room, room - load)
    return {
        "fresh_us": fresh_us,
        "lost": machines * (batch - 1),
        "has_gb": machines * design["disks"] * need["disk_gb"],
        "needs_gb": Fraction(need["total_gb"] * left, 100),
        "cost": machines * (need["machine_price"] + design["disks"] * need["disk_price"]),
    }


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {"machines": (1, 100), "disks": (1, 12), "batch": (1, 200), "zip": (0, len(need["zips"]) - 1)}
    if bad_design(design, limits):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("fresh", m["fresh_us"] is not None and m["fresh_us"] <= need["limit_ms"] * 1000),
        ("power_cut", m["lost"] <= need["lose"]),
        ("room", m["has_gb"] >= m["needs_gb"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    for batch in range(1, 201):
        for machines in range(1, min(100, need["budget"] // need["machine_price"]) + 1):
            if machines * (batch - 1) > need["lose"]:
                break
            for zipped in range(len(need["zips"])):
                for disks in range(1, 13):
                    design = {"machines": machines, "disks": disks, "batch": batch, "zip": zipped}
                    if all(ok for _, ok in report(need, design)):
                        return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
