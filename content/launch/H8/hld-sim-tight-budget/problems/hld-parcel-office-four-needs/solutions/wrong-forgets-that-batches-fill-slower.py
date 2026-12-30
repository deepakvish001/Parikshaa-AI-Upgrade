import json


def plan(need):
    for zipped, (left, _) in enumerate(need["zips"]):
        for machines in range(1, 101):
            disks = max(1, -(-need["total_gb"] * left // (100 * machines * need["disk_gb"])))
            cost = machines * (need["machine_price"] + disks * need["disk_price"])
            if disks > 12 or cost > need["budget"]:
                continue
            for batch in range(1, min(200, need["lose"] // machines + 1) + 1):
                design = {"machines": machines, "disks": disks, "batch": batch, "zip": zipped}
                m = simulate(need, design)
                work_us = (m["fresh_us"] or 0) - (batch - 1) * machines * 10**6 / need["scans"]
                if m["fresh_us"] is not None and work_us <= need["limit_ms"] * 1000:
                    return design
    return None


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
