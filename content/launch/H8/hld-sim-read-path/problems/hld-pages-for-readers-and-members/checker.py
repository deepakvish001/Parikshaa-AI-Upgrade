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
    """One second of the site at its peak. The numbers are exact fractions."""
    servers, workers = design["servers"], design["workers"]
    used = workers * need["worker_mb"]
    free = max(0, need["ram_mb"] - used)
    percent = max(p for mb, p in need["hits"] if mb <= free)
    hits = Fraction(need["public"] * percent, 100)
    misses = need["public"] - hits
    work_ms = hits * need["hit_ms"] + misses * need["miss_ms"] + need["members"] * need["member_ms"]
    busy = work_ms / (servers * workers * 1000)
    member_ms = need["member_ms"] / (1 - busy) if busy < 1 else None  # None: they wait for ever
    queries = misses + need["members"] * need["member_queries"]
    return {"used_mb": used, "busy": busy, "queries": queries, "member_ms": member_ms, "cost": servers * need["server_price"]}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"servers": (1, 200), "workers": (1, 64)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("memory", m["used_mb"] <= need["ram_mb"]),
        ("workers", m["busy"] <= Fraction(70, 100)),
        ("database", m["queries"] <= need["db_limit"]),
        ("member_time", m["member_ms"] is not None and m["member_ms"] <= need["member_limit_ms"]),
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
