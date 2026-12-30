import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json


def cheapest(need):
    """Lift the fleet from 1 until nothing is short; every lift is forced, so the end is the smallest plan."""
    fleet, moved = [1] * 24, True
    while moved:
        moved = False
        for h in range(24):
            low = -(-need["orders"][h] * 100 // (70 * need["server_rps"]))
            for back in range(need["delay"] + 1):
                if fleet[h - back] < low:
                    fleet[h - back], moved = low, True
            if fleet[h] - fleet[h - 1] > need["most_new"]:
                fleet[h - 1], moved = fleet[h] - need["most_new"], True
    return fleet


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    rps = rng.choice([100, 200, 400] if small else [500, 1200, 2000, 4000])
    top = rng.randint(3, 5) if small else rng.randint(20, 200000 * 100 // (75 * rps) if rps > 1000 else 260)
    peak = min(200000, top * rps * 70 // 100)
    low = rng.randint(0, 30)
    shape = [rng.randint(low // 2, low + 5) for _ in range(24)]
    rushes = [8, rng.choice([12, 13]), rng.choice([19, 20, 21])]
    if kind == "midnight":
        rushes = [rng.choice([23, 0, 1, 2]), 13]
    for at in rushes:
        height = rng.randint(55, 100)
        shape[at] = max(shape[at], height)
        for side in (at - 1, (at + 1) % 24):
            shape[side] = max(shape[side], height * rng.randint(20, 70 if kind != "jump" else 30) // 100)
    shape[rng.choice(rushes)] = 100
    need = {
        "orders": [peak * s // 100 for s in shape],
        "server_rps": rps,
        "delay": rng.choice([1, 1, 2] if small else [1, 2, 3]),
        "most_new": max(1, rng.randint(1, 3) if small else top * rng.randint(8, 25 if kind == "jump" else 70) // 100),
        "most": 500,
        "price": rng.randint(2, 60),
        "budget": 1,
    }
    fleet = cheapest(need)
    if max(fleet) > 450:
        continue
    bill, fate = sum(fleet) * need["price"], rng.random()
    need["most"] = max(fleet) + (0 if small else rng.randint(0, 20))
    need["budget"] = bill + bill * rng.choice([0, 0, 2, 4]) // 100
    if fate < 0.09:
        need["budget"] = bill - 1
    elif fate < 0.17 and max(fleet) > 1:
        need["most"] = max(fleet) - 1
        need["budget"] = bill * 2
    print(json.dumps(need))
    made += 1
