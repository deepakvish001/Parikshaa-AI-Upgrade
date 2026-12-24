import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, rounds, kind = A[1], A[2], A[3]
print(n, rounds)
if n > 1:
    if kind == "random":
        print(*[rng.randint(1, i) for i in range(n, 1, -1)])
    elif kind == "one":
        print(*[1 for i in range(n, 1, -1)])
    else:
        print(*[rng.randint(max(1, i - 1), i) for i in range(n, 1, -1)])
