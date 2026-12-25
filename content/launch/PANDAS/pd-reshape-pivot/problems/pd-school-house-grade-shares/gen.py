import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
houses = ["agni", "jal", "nabh", "prithvi", "vayu", "tara"]
names = ["A", "B", "C", "D", "E", "F"]
print(t)
for _ in range(t):
    n = size if kind in ("big", "uneven") else rng.randint(1, size)
    g = rng.randint(2, 6)
    scale = names[:g]
    if kind == "shuffled":
        rng.shuffle(scale)
    got = scale[: max(1, g // 2)] if kind == "unused" else scale
    hs = houses[: rng.randint(2, 6)]
    print(n, g)
    print(*scale)
    for _ in range(n):
        h = rng.choice(hs)
        if kind == "uneven" and rng.randint(1, 10) <= 8:
            h = hs[0]
        print(h, rng.choice(got))
