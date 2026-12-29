import json


def plan(need):
    for line in [0] + [row[0] for row in need["groups"]]:
        pushed = [row for row in need["groups"] if row[0] <= line]
        pushes = sum(Fraction(row[0] * row[2], 3600) for row in pushed)
        for nodes in range(1, 101):
            left = need["budget"] - nodes * need["node_price"]
            if left < 0:
                break
            design = {"line": line, "workers": 0, "nodes": nodes}
            busy = simulate(need, design)["busy"]
            if busy >= 1:
                continue
            if pushed:
                # What all workers must do in a second: the steady pushes, and the largest account in time.
                wanted = pushes + Fraction(pushed[-1][0], need["reach_s"])
                speed = 1000 * (1 - busy) / need["write_ms"]
                design["workers"] = -(-wanted // speed)
            held = dict(report(need, design))
            if held.get("store") and held["open_time"]:
                if all(held.values()):
                    return design
                break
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
