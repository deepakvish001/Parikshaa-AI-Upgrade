import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = rng.choice([1, 2, 3, 4, 5, 7, 8, 10, 16]) if n <= 60 else rng.choice([50, 64, 100, 128, 250, 500])
    k = rng.randint(0, n) if n <= 60 else rng.randint(n // 2, n)
    seen = set()
    while len(seen) < k:
        seen.add("9%09d" % rng.randint(0, 999999999))
    numbers = sorted(seen)
    rng.shuffle(numbers)
    if kind == "few":
        wrong = rng.sample(numbers, min(k, rng.randint(0, 3)))
    elif kind == "pair":
        i = rng.randrange(max(1, k // size + 1)) * size
        block = numbers[i:i + size]
        wrong = rng.sample(block, min(len(block), rng.choice([1, 2, 2, 3])))
    else:
        share = rng.choice([0, 0.05, 0.3, 0.6, 1])
        wrong = [x for x in numbers if rng.random() < share]
    print(json.dumps({"size": size, "numbers": numbers, "wrong": wrong}))
