import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json


def cheapest(need):
    best = None
    giant, window = need["firms"][0], need["window_min"]
    count = {size: need["firms"][1:].count(size) for size in (16, 8, 4, 2, 1)}
    for blocks, minutes, price in need["kinds"]:
        plain = min(window // minutes, 100 * blocks // need["grow_small"])
        for pieces in range(1, 61):
            piece = -(-giant // pieces)
            if piece * minutes + (pieces * need["merge_min"] if pieces > 1 else 0) > need["giant_by"]:
                continue
            beside = min(window // minutes - piece, (100 * blocks - piece * need["grow_giant"]) // need["grow_small"])
            if beside < 0:
                continue
            for shards in range(pieces, 61):
                # Enough slots of every size for the firms of this size and above?
                asked, fits = 0, True
                for size in (16, 8, 4, 2, 1):
                    asked += count[size] * size
                    fits = fits and (pieces * (beside // size) + (shards - pieces) * (plain // size)) * size >= asked
                if fits:
                    if best is None or shards * price < best:
                        best = shards * price
                    break
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made, nones = 0, 0
while made < t:
    small = size == "small"
    if small:
        others = [rng.choice([1, 2, 4, 8]) for _ in range(rng.randint(3, 7))]
        giant = rng.randint(12, 60)
        base = rng.randint(11, 30)
    else:
        weights = [6, 5, 4, 2, 1] if kind != "chunky" else [3, 2, 2, 3, 5]
        others = rng.choices([1, 2, 4, 8, 16], weights, k=rng.randint(40, 199))
        giant = rng.randint(80, 600)
        base = rng.randint(30, 90)
    minutes = rng.choice([2, 3, 4, 5])
    price = rng.randint(30, 80)
    kinds = []
    for i in range(rng.randint(1, 3)):
        # A bigger kind costs more than its share, or it is quicker as well.
        kinds.append([min(1000, base * (i + 1) + rng.randint(0, 5)), max(1, minutes - rng.randint(0, i)), min(1000, price * (i + 1) + rng.randint(-25, 15) * i)])
    window = min(1440, base * minutes * rng.randint(60, 180) // 100)
    if kind == "chunky":
        others.sort()
    need = {
        "firms": [giant] + others,
        "kinds": kinds,
        "grow_giant": rng.choice([100, 110, 130, 200]),
        "grow_small": rng.choice([100, 120, 150, 200]) if kind != "growing" else rng.choice([180, 220, 300]),
        "window_min": window,
        "merge_min": rng.choice([1, 2, 4, 8, 15]),
        "giant_by": max(1, window * rng.choice([60, 80, 100, 100]) // 100),
        "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if nones >= max(1, t // 6) or rng.random() < 0.7:
            continue
        nones += 1
        need["budget"] = 8 * price if small else 60 * price
    else:
        if small and low > 8 * price:
            continue
        cut = rng.random() < 0.1 and low > 1
        need["budget"] = low - 1 if cut else low + low * rng.choice([0, 0, 2, 5]) // 100
    print(json.dumps(need))
    made += 1
