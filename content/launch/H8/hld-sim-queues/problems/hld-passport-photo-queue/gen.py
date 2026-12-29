import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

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


def cheapest(need):
    came, per, slots = need["arrivals"], need["per_worker"], len(need["arrivals"])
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
    for start in range(slots):
        extra = min(60, need["licences"])
        for workers in range(1, min(60, need["licences"]) + 1):
            if not holds(workers, extra, start):
                continue
            while extra > 0 and holds(workers, extra - 1, start):
                extra -= 1
            cost = workers * need["worker_price"] + extra * need["extra_price"]
            if workers + extra <= need["licences"] and (best is None or cost < best):
                best = cost
            if extra == 0:
                break
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    slots = rng.randint(6, 10) if small else rng.randint(30, 48)
    per = rng.choice([5, 10, 20]) if small else rng.choice([40, 80, 150, 200])
    calm = rng.randint(1, 2) if small else rng.randint(2, 9)
    came = [rng.randint(calm * per // 2, calm * per) for _ in range(slots)]
    for _ in range(2 if kind == "two" else 0 if rng.random() < 0.12 else 1):
        at, long = rng.randint(0, slots - 3), rng.randint(1, 3) if small else rng.randint(2, 9)
        for x in range(at, min(slots, at + long)):
            came[x] += rng.randint(per, per * (4 if small else 25))
    if not small or rng.random() < 0.5:
        came[-1] = min(came[-1], per * calm // 2)
    shift = rng.randint(1, 4) if small else rng.randint(3, 14)
    price = rng.randint(20, 60) if small else rng.randint(100, 900)
    part = max(1, price * shift * rng.choice([80, 100, 130, 200, 300] if kind != "dear" else [150, 300, 500]) // 100 // slots)
    need = {
        "arrivals": [min(10000, x) for x in came],
        "per_worker": per,
        "limit": rng.randint(0, 2) if small else rng.randint(0, 6),
        "shift": shift,
        "licences": rng.randint(3, 9) if small else rng.randint(10, 60),
        "worker_price": price,
        "extra_price": min(1000, part),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.9:
            continue
        need["budget"] = 20 * need["worker_price"]
    else:
        none = rng.random() < 0.1 and low > 1
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
