import json


def plan(need):
    # TODO: work the design out from need
    return {"batch": 1, "wait_ms": 0, "writers": 1}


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
    """What the writer does in each row of the day with this design. The numbers are exact fractions."""
    batch, wait, writers = design["batch"], design["wait_ms"], design["writers"]
    delay = busy = writes = Fraction(0)
    biggest = 0
    for rate, count in need["hours"]:
        n = min(batch, rate * wait // 1000 + 1)
        close = Fraction((batch - 1) * 1000, rate) if n == batch else wait
        write = need["fixed_ms"] + Fraction(n * need["log_us"], 1000)
        delay = max(delay, close + write)
        busy = max(busy, Fraction(rate, n) * write / (1000 * writers))
        writes += Fraction(count * 3600 * rate, n)
        biggest = max(biggest, n)
    cost = writers * need["writer_price"] + writes * need["write_price"] / 1000000
    return {"delay": delay, "biggest": biggest, "busy": busy, "cost": cost}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"batch": (1, 500), "wait_ms": (0, 5000), "writers": (1, 100)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("delay", m["delay"] <= need["limit_ms"]),
        ("lost", m["biggest"] <= need["max_lost"]),
        ("busy", m["busy"] <= Fraction(80, 100)),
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
