import json


def plan(need):
    came, per, slots = need["arrivals"], need["per_worker"], len(need["arrivals"])
    # a queue longer than the photos of the last limit + 1 slots holds one that is too old
    room = [sum(came[max(0, t - need["limit"]):t + 1]) for t in range(slots)]
    room[-1] = 0

    def holds(workers, extra, start):
        queue = 0
        for t in range(slots):
            there = workers + extra if start <= t < start + need["shift"] else workers
            queue = max(0, queue + came[t] - there * per)
            if queue > room[t]:
                return False
        return True

    best = None
    for start in [came.index(max(came))]:
        extra = min(60, need["licences"])
        for workers in range(1, min(60, need["licences"], need["budget"] // need["worker_price"]) + 1):
            if not holds(workers, extra, start):
                continue
            while extra > 0 and holds(workers, extra - 1, start):
                extra -= 1
            cost = workers * need["worker_price"] + extra * need["extra_price"]
            if workers + extra <= need["licences"] and (best is None or cost < best[0]):
                best = (cost, {"workers": workers, "extra": extra, "start": start})
            if extra == 0:
                break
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
