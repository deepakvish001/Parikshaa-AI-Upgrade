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


PERIODS = [0, 10, 60, 1440]  # minutes, by mode; 0 is live


def simulate(need, design):
    """The midnight runs, the live load and the cost of a day."""
    batch, live = design["batch_workers"], design["live_workers"]
    ends, work, events, runs = [], 0, 0, 0  # ends: (period, stale_min, worker-seconds until this run ends)
    late_slips = False
    for i, f in enumerate(need["features"]):
        period = PERIODS[design[f"f{i + 1}"]]
        if period == 0:
            events += f["events"]
            late_slips = late_slips or f["exact"] == 1
            continue
        work += f["scan_s"]
        ends.append((period, f["stale_min"], work))
        runs += 1440 // period * f["run_price"]
    cost = batch * need["batch_price"] + live * need["live_price"] + runs
    if len(ends) < 5:
        cost += need["stream_price"]
    return {"ends": ends, "work": work, "events": events, "late_slips": late_slips, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    limits = {**{f"f{i}": (0, 3) for i in range(1, 6)}, "batch_workers": (0, 200), "live_workers": (0, 200)}
    if bad_design(design, limits):
        return [("design", False)]
    m, batch = simulate(need, design), design["batch_workers"]
    shortest = min((period for period, _, _ in m["ends"]), default=0)
    some = batch > 0 or not m["ends"]
    # a run ends after work / batch seconds: both sides are multiplied by batch, so all numbers stay whole
    return [
        ("fresh", some and all(work <= (stale - period) * 60 * batch for period, stale, work in m["ends"])),
        ("done", some and m["work"] <= shortest * 60 * batch),
        ("live", m["events"] * 100 <= 70 * design["live_workers"] * need["worker_eps"]),
        ("exact", not m["late_slips"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    for code in range(1024):
        modes = {f"f{i + 1}": code >> 2 * i & 3 for i in range(5)}
        for batch in range(min(200, need["budget"] // need["batch_price"]) + 1):
            for live in range(min(200, need["budget"] // need["live_price"]) + 1):
                design = {**modes, "batch_workers": batch, "live_workers": live}
                if all(ok for _, ok in report(need, design)):
                    return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
