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
    """The store, one opening of the app and the slowest push at the peak, in exact fractions."""
    line, workers, nodes = design["line"], design["workers"], design["nodes"]
    pushes, pulled, largest = Fraction(0), Fraction(0), 0
    for followers, accounts, posts in need["groups"]:
        if followers <= line:
            pushes += Fraction(followers * posts, 3600)
            largest = followers  # the sizes rise
        else:
            pulled += Fraction(followers * accounts, need["users"])
    busy = (pushes + need["opens"] * (1 + pulled)) / (nodes * need["node_ops"])
    open_ms = reach_s = None  # the store cannot keep up, or the workers cannot
    if busy < 1:
        open_ms = need["read_ms"] * (1 + pulled) / (1 - busy)
        rate = workers * 1000 * (1 - busy) / need["write_ms"]
        if largest == 0:
            reach_s = Fraction(0)
        elif rate > pushes:
            reach_s = largest / (rate - pushes)
    cost = workers * need["worker_price"] + nodes * need["node_price"]
    return {"busy": busy, "open_ms": open_ms, "reach_s": reach_s, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"line": (0, 10**7), "workers": (0, 500), "nodes": (1, 100)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("store", m["busy"] <= Fraction(70, 100)),
        ("open_time", m["open_ms"] is not None and m["open_ms"] <= need["open_ms"]),
        ("reach", m["reach_s"] is not None and m["reach_s"] <= need["reach_s"]),
        ("cost", m["cost"] <= need["budget"]),
    ]


def cheapest(need):
    best = None
    for line in [0] + [row[0] for row in need["groups"]]:
        pushed = [row for row in need["groups"] if row[0] <= line]
        pushes = sum(Fraction(row[0] * row[2], 3600) for row in pushed)
        for nodes in range(1, 101):
            cost = nodes * need["node_price"]
            if best is not None and cost >= best:
                break
            design = {"line": line, "workers": 0, "nodes": nodes}
            busy = simulate(need, design)["busy"]
            if busy >= 1:
                continue
            if pushed:
                wanted = pushes + Fraction(pushed[-1][0], need["reach_s"])
                design["workers"] = -(-wanted * need["write_ms"] // (1000 * (1 - busy)))
            cost += design["workers"] * need["worker_price"]
            if (best is None or cost < best) and all(ok for _, ok in report({**need, "budget": 10**9}, design)):
                best = cost
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made, nones = 0, 0
while made < t:
    small = size == "small"
    users = rng.randint(20, 90) * 1000 if small else rng.randint(5, 90) * 100000
    rows, share = [], []
    count = rng.randint(2, 4) if small else rng.randint(3, 8)
    f = rng.randint(20, 200)
    for i in range(count):
        if f > users:
            break
        # How many accounts of this size one user follows on average: small ones many, big ones few.
        follows = rng.randint(200, 900) / 100 / (i + 1)
        accounts = max(1, min(100000, round(follows * users / f)))
        rows.append([f, accounts, max(1, min(100000, round(accounts * rng.choice([1, 2, 5, 20]) / rng.choice([10, 30, 100]))))])
        f = f * rng.choice([4, 6, 10, 20]) + rng.randint(0, 9)
    read_ms = rng.choice([1, 2, 3])
    need = {
        "users": users,
        "groups": rows,
        "opens": rng.randint(20, 300) if small else rng.randint(500, 9000),
        "node_ops": rng.choice([400, 800, 1500] if small else [4000, 8000, 15000]),
        "read_ms": read_ms,
        "write_ms": rng.choice([2, 4, 8]),
        "open_ms": read_ms * rng.choice([4, 8, 14, 25] if kind != "slow" else [30, 60, 100]),
        "reach_s": rng.choice([10, 30, 60, 300]) if kind != "slow" else rng.choice([5, 10, 20]),
        "worker_price": rng.randint(10, 40),
        "node_price": rng.randint(30, 160) if kind != "dear" else rng.randint(5, 20),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if nones >= max(1, t // 6) or rng.random() < 0.7:
            continue
        nones += 1
        need["budget"] = 700 if small else 30000
    else:
        if small and low > 900:
            continue
        cut = rng.random() < 0.1
        need["budget"] = low - 1 if cut else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
