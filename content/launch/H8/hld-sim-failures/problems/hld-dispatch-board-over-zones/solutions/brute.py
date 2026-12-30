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


def first(need):
    top = [min(40, need["budget"] // need["price"][z]) for z in "abc"]
    for a in range(top[0] + 1):
        for b in range(top[1] + 1):
            for c in range(top[2] + 1):
                design = {"a": a, "b": b, "c": c}
                if simulate(need, design)["cost"] <= need["budget"] and all(ok for _, ok in report(need, design)):
                    return design
    return None


for _ in range(int(input())):
    design = first(json.loads(input()))
    print(json.dumps(design))
    print("no design" if design is None else "-")
