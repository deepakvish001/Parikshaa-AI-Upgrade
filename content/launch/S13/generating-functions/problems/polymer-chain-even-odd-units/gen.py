import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    a, b, c = (rng.randint(0, A[3]) for _ in range(3))
    if a + b + c == 0:
        c = 1
    print(rng.randint(1, A[2]), a, b, c)
elif kind == "parity":
    # n and b of the same parity, no free type
    b = rng.randint(1, A[3])
    print(b + 2 * rng.randint(0, A[2] // 2), rng.randint(0, A[3]), b, 0)
elif kind == "given":
    print(*A[2:])
elif kind == "longest":
    print(10**18, *A[2:])
elif kind == "period":
    # n is a multiple of the period of powers, and one base is 0
    a, b = rng.randint(1, A[2]), rng.randint(1, A[2])
    print(998244352 * rng.randint(1, 10**9), a, b, a + b - 2 * rng.randint(0, (a + b) // 2) if a + b <= 10**5 else (a + b) % 2)
else:
    # a, b, c given, n close to the top
    print(rng.randint(10**17, 10**18), A[2], A[3], A[4])
