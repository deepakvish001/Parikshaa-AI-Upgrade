# Any design that holds every need is right: the simulator says so, not the reference's design.
# The program prints two lines for each case, the design as JSON (null when there is none) and what it says of the needs;
# only the design counts here, and it is run again.
import json
import sys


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


def fail(why):
    print(why)
    sys.exit(1)


needs = [json.loads(x) for x in open(sys.argv[1]).read().split("\n")[1:] if x.strip()]
wanted = [x for x in open(sys.argv[2]).read().split("\n") if x.strip()]
said = [x for x in open(sys.argv[3]).read().split("\n") if x.strip()]
if len(said) != 2 * len(needs):
    fail(f"two lines for each case: {2 * len(needs)}, not {len(said)}")
for i, need in enumerate(needs):
    try:
        design = json.loads(said[2 * i])
    except ValueError:
        fail(f"case {i + 1}: the design is not JSON")
    possible = json.loads(wanted[2 * i]) is not None
    if design is None:
        if possible:
            fail(f"case {i + 1}: a design exists")
        continue
    try:
        broken = [name for name, ok in report(need, design) if not ok]
    except Exception as e:
        fail(f"case {i + 1}: the simulator cannot run this design ({type(e).__name__})")
    if broken:
        fail(f"case {i + 1}: does not hold: {', '.join(broken)}")
    if not possible:
        fail(f"case {i + 1}: this design holds and the reference found none: tell us")
