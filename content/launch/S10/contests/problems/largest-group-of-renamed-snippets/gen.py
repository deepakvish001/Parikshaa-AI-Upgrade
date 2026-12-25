import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind == "random":
    code = [rng.choice([1, 2, 3, -1]) for _ in range(n)]
elif kind == "vars":
    code = [rng.randint(1, 4) for _ in range(n)]
elif kind == "same":
    code = [7] * n
elif kind == "distinct":
    code = list(range(1, n + 1))
elif kind == "keywords":
    code = [-rng.randint(1, 2) if rng.random() < 0.7 else rng.randint(1, 3) for _ in range(n)]
elif kind == "copies":
    length = rng.randint(2, max(2, min(8, n)))
    base = [rng.choice([1, 2, 3, 1, -2]) for _ in range(length)]
    code = []
    while len(code) < n:
        shift = rng.randint(0, 20) * 10
        piece = [v + shift if v > 0 else v for v in base]
        if rng.random() < 0.3:
            piece[rng.randrange(length)] = rng.choice([-1, -2, 1 + shift])
        code.extend(piece)
    code = code[:n]
elif kind == "period":
    block = [rng.randint(1, 50) for _ in range(rng.randint(2, 40))]
    code = [block[i % len(block)] for i in range(n)]
    for _ in range(3):
        code[rng.randrange(n)] = -rng.randint(1, 3)
else:
    code = [rng.choice([1, -1]) * rng.randint(99990, 100000) for _ in range(n)]
print(n, m)
print(*code)
