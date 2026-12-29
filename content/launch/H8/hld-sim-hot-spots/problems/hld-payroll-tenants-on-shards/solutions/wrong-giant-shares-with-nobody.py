import json


def plan(need):
    giant, window = need["firms"][0], need["window_min"]
    grow_giant, grow_small = need["grow_giant"], need["grow_small"]
    for kind, (blocks, minutes, price) in enumerate(need["kinds"]):
        most = min(60, need["budget"] // price)
        # Free blocks for small firms, counted as they are today, on a shard without the giant.
        plain = min(window // minutes, 100 * blocks // grow_small)
        for pieces in range(1, most + 1):
            piece = -(-giant // pieces)
            merge = pieces * need["merge_min"] if pieces > 1 else 0
            if piece * minutes + merge > need["giant_by"]:
                continue
            beside = min(window // minutes - piece, (100 * blocks - piece * grow_giant) // grow_small)
            if beside < 0:
                continue
            beside = 0
            shards = pack(need["firms"], [beside] * pieces + [plain] * (most - pieces), pieces)
            if shards is not None:
                return {"kind": kind, "shards": shards}
    return None


def pack(firms, free, pieces):
    """The small firms, biggest first, each on the first shard with room for it. Each size divides the
    next, so it does not matter which shard a firm takes: the others lose no slot."""
    shards = [[0] if i < pieces else [] for i in range(len(free))]
    for number in sorted(range(1, len(firms)), key=lambda i: -firms[i]):
        for i in range(len(free)):
            if free[i] >= firms[number]:
                free[i] -= firms[number]
                shards[i].append(number)
                break
        else:
            return None
    return [shard for shard in shards if shard]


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
