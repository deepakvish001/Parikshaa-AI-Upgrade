import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for r in range(4):
    if kind == "tiny":
        row = [rng.randint(-2, 2) for _ in range(n)]
    elif kind == "small":
        row = [rng.randint(-10, 10) for _ in range(n)]
    elif kind == "zero":
        row = [0] * n
    elif kind == "equal":
        row = [7 if r < 2 else -7] * n
    elif kind == "never":
        row = [rng.randint(1, 5 * 10**8) for _ in range(n)]
    elif kind == "edge":
        sign = 1 if r < 2 else -1
        row = [sign * (5 * 10**8 - rng.randint(0, 1)) for _ in range(n)]
    elif kind == "mirror":
        if r % 2 == 0:
            base = [rng.randint(-5 * 10**8, 5 * 10**8) for _ in range(n)]
            row = base
        else:
            row = [-v for v in base]
            rng.shuffle(row)
    else:
        row = [rng.randint(-5 * 10**8, 5 * 10**8) for _ in range(n)]
    print(*row)
