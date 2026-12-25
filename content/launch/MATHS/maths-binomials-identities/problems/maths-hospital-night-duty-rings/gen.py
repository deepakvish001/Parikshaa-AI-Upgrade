import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    q = rng.randint(1, 8)
    k = rng.randint(1, A[2])
    print(q, k)
    print(*[rng.randint(1, 7) for _ in range(q)])
else:
    N = 500000
    q = 100000
    if kind == "big":
        k = rng.randint(2, 6)
    elif kind == "one":
        k = 1
    elif kind == "two":
        k = 2
    elif kind == "half":
        k = rng.randint(N // 4, N // 2)
    else:
        k = 3
    print(q, k)
    ns = [rng.randint(N - 200000, N) for _ in range(q)]
    ns[0] = N
    print(*ns)
