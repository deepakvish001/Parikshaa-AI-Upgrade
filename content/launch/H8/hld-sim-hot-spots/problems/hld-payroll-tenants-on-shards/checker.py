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
    """The pay night and the blocks after a year on every shard, and when the giant's payslips are ready."""
    blocks, minutes, price = need["kinds"][design["kind"]]
    firms, shards = need["firms"], design["shards"]
    pieces = sum(0 in shard for shard in shards)
    piece = -(-firms[0] // pieces)  # rounded up
    night, later = [], []
    for shard in shards:
        small = sum(firms[i] for i in shard if i != 0)
        big = piece if 0 in shard else 0
        night.append((small + big) * minutes)
        later.append(small * need["grow_small"] + big * need["grow_giant"])  # in hundredths of a block
    merge = pieces * need["merge_min"] if pieces > 1 else 0
    return {"night": night, "later": later, "giant_min": piece * minutes + merge, "cost": len(shards) * price}


def placed(need, design):
    """Is this a placement at all: a kind, 1 to 60 lists, the giant somewhere, and every other firm exactly once?"""
    if not isinstance(design, dict) or set(design) != {"kind", "shards"}:
        return False
    kind, shards = design["kind"], design["shards"]
    if type(kind) is not int or not 0 <= kind < len(need["kinds"]):
        return False
    if type(shards) is not list or not 1 <= len(shards) <= 60 or any(type(s) is not list for s in shards):
        return False
    if any(type(i) is not int for s in shards for i in s) or any(len(set(s)) != len(s) for s in shards):
        return False
    others = sorted(i for s in shards for i in s if i != 0)
    return others == list(range(1, len(need["firms"]))) and any(0 in s for s in shards)


def report(need, design):
    """Each need with True when this design holds it."""
    if not placed(need, design):
        return [("design", False)]
    m = simulate(need, design)
    return [
        ("night", max(m["night"]) <= need["window_min"]),
        ("giant", m["giant_min"] <= need["giant_by"]),
        ("room", max(m["later"]) <= 100 * need["kinds"][design["kind"]][0]),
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
