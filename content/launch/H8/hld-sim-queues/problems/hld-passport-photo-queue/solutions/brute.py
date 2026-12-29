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


from collections import deque


def simulate(need, design):
    """One day with these workers: the greatest age at a count, what is left at the end, and the price."""
    first, last = design["start"], design["start"] + need["shift"] - 1
    queue = deque()  # [slot, photos], the oldest in front
    oldest = 0
    for t, came in enumerate(need["arrivals"]):
        if came:
            queue.append([t, came])
        there = design["workers"] + (design["extra"] if first <= t <= last else 0)
        can = there * need["per_worker"]
        while queue and can:
            done = min(can, queue[0][1])
            can -= done
            queue[0][1] -= done
            if queue[0][1] == 0:
                queue.popleft()
        if queue:
            oldest = max(oldest, t - queue[0][0])
    cost = design["workers"] * need["worker_price"] + design["extra"] * need["extra_price"]
    return {"oldest": oldest, "left": sum(n for _, n in queue), "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"workers": (1, 60), "extra": (0, 60), "start": (0, 47)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("oldest", m["oldest"] <= need["limit"]),
        ("closing", m["left"] == 0),
        ("licences", design["workers"] + design["extra"] <= need["licences"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def first(need):
    for workers in range(1, min(60, need["licences"]) + 1):
        for extra in range(0, min(60, need["licences"] - workers) + 1):
            if workers * need["worker_price"] + extra * need["extra_price"] > need["budget"]:
                break
            for start in range(len(need["arrivals"])):
                design = {"workers": workers, "extra": extra, "start": start}
                if all(ok for _, ok in report(need, design)):
                    return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
