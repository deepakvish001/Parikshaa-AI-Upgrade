import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    length = n if n > 60 else rng.randint(1, n)
    price = rng.randint(1, 5)
    full = rng.randint(price, price * 4)
    room = rng.randint(3, 40 if n > 60 else 8)
    usual = max(1, room // 2)
    new = [rng.randint(0, usual) for _ in range(length)]
    if kind == "quiet":
        new = [x if rng.random() < 0.3 else 0 for x in new]
    if kind == "crowd":
        new = [min(40, room + rng.randint(1, 3)) if rng.random() < 0.15 else x for x in new]
    down = []
    for _ in range(rng.randint(1, 1 + length // 15) if kind != "crowd" else rng.randint(0, 1)):
        a = rng.randint(0, length)
        down.append([a, a + rng.randint(0, 25 if kind == "long" else 5)])
    tries = rng.randint(1, 3) if kind == "few" else rng.randint(2, 10)
    if kind == "purse":
        price, full = 1, rng.randint(1, 3)
    print(json.dumps({"price": price, "full": full, "tries": tries, "room": room, "new": new, "down": down}))
