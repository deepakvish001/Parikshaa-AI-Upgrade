import json


def plan(need):
    rows, work = need["arrivals"], need["bulk_work"]
    # hands that the urgent reports need at least: all that come in minutes a to b must be sent in b - a + limit minutes
    hands = 0
    for a in range(len(rows)):
        total = 0
        for b in range(a, len(rows)):
            total += rows[b][0]
            hands = max(hands, -(-total // (b - a + need["urgent_limit"])))
    busy = [m for m, row in enumerate(rows) if row[1]]
    time = busy[-1] - busy[0] + need["bulk_limit"] if busy else 1
    bundles = sum(row[1] for row in rows)

    pairs = []
    for lone in range(31):
        for shared in range(1, 31):
            cost = lone * need["urgent_price"] + shared * need["shared_price"]
            if cost <= need["budget"] and lone + shared >= hands:
                pairs.append((cost, lone, shared))
    for _, lone, shared in sorted(pairs):
        for piece in range(work, 0, -1):
            parts = -(-work // piece)
            if shared * time < bundles * (work + parts * need["open_time"]):
                break  # smaller pieces only add more opening
            design = {"urgent_only": lone, "shared": shared, "piece": piece}
            if all(ok for _, ok in report(need, design)):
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


from collections import deque


def simulate(need, design):
    """The whole morning with this design: the slowest urgent report, the slowest piece, and the price."""
    lone, free, size = design["urgent_only"], design["shared"], design["piece"]
    whole, rest = divmod(need["bulk_work"], size)
    pieces = [size] * whole + [rest] * (rest > 0)
    urgent, bulk = deque(), deque()  # minutes of arrival; (minute of arrival, length)
    back = {}  # minute: shared workers who are free again then
    slow_urgent = slow_bulk = minute = 0
    while minute < len(need["arrivals"]) or urgent or bulk:
        free += back.pop(minute, 0)
        if minute < len(need["arrivals"]):
            reports, bundles = need["arrivals"][minute]
            urgent.extend([minute] * reports)
            bulk.extend([(minute, length) for length in pieces] * bundles)
        taken = min(len(urgent), lone + free)
        for _ in range(taken):
            slow_urgent = max(slow_urgent, minute + 1 - urgent.popleft())
        helping = max(0, taken - lone)  # shared workers on urgent reports
        free -= helping
        back[minute + 1] = back.get(minute + 1, 0) + helping
        while free and bulk:
            came, length = bulk.popleft()
            done = minute + need["open_time"] + length
            free -= 1
            back[done] = back.get(done, 0) + 1
            slow_bulk = max(slow_bulk, done - came)
        minute += 1
    cost = design["urgent_only"] * need["urgent_price"] + design["shared"] * need["shared_price"]
    return {"urgent": slow_urgent, "bulk": slow_bulk, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"urgent_only": (0, 30), "shared": (1, 30), "piece": (1, 30)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("urgent", m["urgent"] <= need["urgent_limit"]),
        ("bulk", m["bulk"] <= need["bulk_limit"]),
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
