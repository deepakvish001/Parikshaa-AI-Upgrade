import random
import sys

# Args: seed n m k hi
#   or: seed mode n m ... (anti modes):
#   ties n m k: many routes waste nothing, only the bill tells them apart
#   zero n m k: every stop is free
#   rare n m k: fees are multiples of k except for a few, so routes differ by little
#   top n m k: fees next to the largest value, a bill near 2 * 10^8
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if isinstance(A[1], str):
    mode, n, m, k = A[1:5]
    print(n, m, k)
    for i in range(n):
        if mode == "ties":
            row = [rng.randint(0, 40) * (k // 2) for j in range(m)]
        elif mode == "zero":
            row = [0] * m
        elif mode == "rare":
            row = [rng.randint(1, 1000) * k + (1 if rng.random() < 0.01 else 0) for j in range(m)]
        else:
            row = arr(m, 999990, 1000000)
        print(*row)
    sys.exit()

n, m, k, hi = A[1], A[2], A[3], A[4]
print(n, m, k)
for i in range(n):
    print(*arr(m, 0, hi))
