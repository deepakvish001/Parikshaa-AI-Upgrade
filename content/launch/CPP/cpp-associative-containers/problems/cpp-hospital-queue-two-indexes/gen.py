import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "anti":
    half = q // 2
    for i in range(half):
        print(1, i * 7 + 1, rng.randint(1, 100))
    for i in range(q - half):
        print(5 if i % 8 else 2)
else:
    big = kind == "big"
    pool = [rng.randint(1, 10 ** 9) for _ in range(20000 if big else rng.randint(2, 6))]
    levels = [1, 100] if kind == "two" else [50] if kind == "same" else list(range(1, 101 if big else 4))
    weights = [6, 2, 2, 1, 2] if big else [5, 3, 3, 2, 2]
    for _ in range(q):
        k = rng.choices([1, 2, 3, 4, 5], weights)[0]
        if k in (2, 5):
            print(k)
        elif k == 4:
            print(k, rng.choice(pool))
        else:
            print(k, rng.choice(pool), rng.choice(levels))
