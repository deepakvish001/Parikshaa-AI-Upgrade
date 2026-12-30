import itertools
import json


def plan(need):
    choices = []
    for f in need["features"]:
        modes = [] if f["exact"] or f["stale_min"] > 10 else [0]
        choices.append(modes + [mode for mode in (1, 2, 3) if PERIODS[mode] < f["stale_min"]])
    best = None
    for modes in itertools.product(*choices):
        work = events = batch = 0
        shortest = 1440
        for f, mode in zip(need["features"], modes):
            if mode == 0:
                events += f["events"]
                continue
            work += f["scan_s"]
            shortest = min(shortest, PERIODS[mode])
            batch = max(batch, -(-work // (60 * (f["stale_min"] - PERIODS[mode]))))
        batch = max(batch, -(-work // (60 * shortest)))
        live = -(-events * 100 // (70 * need["worker_eps"]))
        if batch > 200 or live > 200:
            continue
        design = {f"f{i + 1}": mode for i, mode in enumerate(modes)}
        design.update({"batch_workers": batch, "live_workers": live})
        cost = simulate(need, design)["cost"]
        if best is None or cost < best[0]:
            best = (cost, design)
    return best[1] if best and best[0] <= need["budget"] else None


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
