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


def simulate(need, design):
    """The dispatch board at its peak: all zones up, and then with each zone lost in turn."""
    count, whole = design, sum(design.values())
    normal, answer_ms, lost = None, None, {}
    if whole:
        normal = Fraction(need["calls"], whole * need["server_rps"])
        answer_ms = Fraction(sum(count[z] * need["ms"][z] for z in "abc"), whole)
    for z in "abc":
        left = whole - count[z]
        lost[z] = Fraction(need["calls"], left * need["server_rps"]) if left else None  # nobody is left
    used = sum(1 for z in "abc" if count[z])
    cost = sum(count[z] * need["price"][z] for z in "abc") + used * need["zone_fee"]
    return {"normal": normal, "lost": lost, "answer_ms": answer_ms, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"a": (0, 40), "b": (0, 40), "c": (0, 40)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("normal", m["normal"] is not None and m["normal"] <= Fraction(50, 100)),
        ("zone_lost", all(busy is not None and busy <= Fraction(85, 100) for busy in m["lost"].values())),
        ("answer_ms", m["answer_ms"] is not None and m["answer_ms"] <= need["limit_ms"]),
        ("cost", m["cost"] <= need["budget"]),
    ]

TOP, MOST = 5000, 10**5


def cheapest(need):
    late = {z: need["ms"][z] - need["limit_ms"] for z in "abc"}
    whole = -(-need["calls"] * 2 // need["server_rps"])
    left = -(-need["calls"] * 20 // (17 * need["server_rps"]))
    best = None
    for a in range(41):
        for b in range(max(0, left - a), 41):
            low = max(0, whole - a - b, left - a, left - b)
            for c in range(low, 41):
                if a * late["a"] + b * late["b"] + c * late["c"] <= 0:
                    cost = simulate(need, {"a": a, "b": b, "c": c})["cost"] if best is None or a * need["price"]["a"] + b * need["price"]["b"] + c * need["price"]["c"] < best else best
                    best = cost if best is None else min(best, cost)
                    break
                if late["c"] >= 0:
                    break
    return best


def draw(small, kind):
    rps = rng.choice([200, 300, 450]) if small else rng.choice([400, 800, 1500, 2500])
    top = 4 if small else 17
    base = rng.randint(20, 60)
    price = {z: base + rng.randint(0, 25 if kind != "dear" else 90) for z in "abc"}
    ms = {z: rng.randint(2, 12) if kind == "near" else rng.choice([2, 4, 7, 11, 18, 30]) for z in "abc"}
    order = sorted(ms.values())
    return {
        "calls": rng.randint(rps // 3, rps * top),
        "server_rps": rps,
        "price": price,
        "zone_fee": rng.choice([0, 10, 40, 90]) * (1 if small else 4),
        "ms": ms,
        "limit_ms": max(1, rng.randint(order[0] + (order[1] - order[0]) // 2, order[2] + 1)),
        "budget": 1,
    }


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    need = draw(size == "small", kind)
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.93:
            continue
        need["budget"] = TOP
    else:
        none = low > 1 and rng.random() < 0.12
        need["budget"] = low - 1 if none else low + low * rng.choice([0, 0, 2, 5]) // 100
    if need["budget"] > MOST:
        continue
    print(json.dumps(need))
    made += 1
