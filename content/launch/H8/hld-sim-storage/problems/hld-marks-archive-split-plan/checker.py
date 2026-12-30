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


import math


def simulate(need, design):
    """The fullest and the busiest shard of all years, the data moved and the price. Exact fractions."""
    now, later, split_year = design["now"], design["later"], design["split_year"]
    disk_used = rps_used = Fraction(0)
    moved, shard_years = Fraction(0), 0
    for year in range(1, need["years"] + 1):
        gb = need["gb_first"] + (year - 1) * need["gb_year"]
        rps = need["rps_first"] + (year - 1) * need["rps_year"]
        shards = now if year <= split_year else later
        disk_used = max(disk_used, Fraction(gb, shards * need["shard_gb"]))
        rps_used = max(rps_used, Fraction(rps, shards * need["shard_rps"]))
        shard_years += shards
        if year == split_year < need["years"]:
            moved = gb * (1 - Fraction(min(now, later), math.lcm(now, later)))
    return {"disk_used": disk_used, "rps_used": rps_used, "moved_gb": moved, "cost": shard_years * need["price"]}


def report(need, design):
    """Each need with True when this design holds it."""
    if bad_design(design, {"now": (1, 64), "later": (1, 64), "split_year": (1, 10)}):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("size", m["disk_used"] <= Fraction(80, 100)),
        ("load", m["rps_used"] <= Fraction(70, 100)),
        ("moved", m["moved_gb"] <= need["move_gb"]),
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
