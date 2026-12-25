import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for i in range(q):
    op = rng.choice([1, 1, 2])
    if kind in ("fill", "up", "down"):
        op = 1 if i < q // 2 else 2
    if kind == "empty":
        op = rng.choice([1, 2, 2])
    if i == q - 1:
        op = 2
    if op == 2:
        print(2)
        continue
    level, floor = rng.randint(1, 5), rng.randint(0, 100)
    if kind in ("small", "fill"):
        level, floor = rng.randint(1, 2), rng.randint(0, 2)
    if kind == "same":
        level, floor = 3, 7
    if kind == "onelevel":
        level = 5
    if kind == "up":
        level, floor = 1 + i * 10 // q % 5, 100 - i % 101
    if kind == "down":
        level, floor = 5 - i * 10 // q % 5, i % 101
    print(1, level, floor)
