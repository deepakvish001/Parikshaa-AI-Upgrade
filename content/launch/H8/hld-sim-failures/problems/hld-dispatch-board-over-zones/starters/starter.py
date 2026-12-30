import json


def plan(need):
    # TODO: work the design out from need
    return {"a": 1, "b": 1, "c": 1}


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
