import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, 4)
    a = [rng.randint(1, 7) for _ in range(n)]
    b = [rng.randint(1, 7) for _ in range(n)]
elif kind == "wrap":
    n = rng.randint(2, 4)
    b = [rng.randint(2, 5) for _ in range(n)]
    a = [rng.randint(b[i] + 1, 9) for i in range(n)]
elif kind == "same":
    n = rng.randint(2, 4)
    a = [rng.randint(1, 7)] * n
    b = [rng.randint(1, 4)] * n
else:
    n = A[2]
    if kind == "big":
        a = [rng.randint(1, 10**9) for _ in range(n)]
        b = [rng.randint(1, 10**9) for _ in range(n)]
    elif kind == "top":
        a = [10**9 - rng.randint(0, 5) for _ in range(n)]
        b = [10**9 if rng.random() < 0.5 else rng.randint(4 * 10**8, 10**9) for _ in range(n)]
    elif kind == "tiny":
        a = [rng.randint(1, 10**9) for _ in range(n)]
        b = [rng.randint(1, 7) for _ in range(n)]
    elif kind == "nocap":
        a = [rng.randint(1, 10**6) for _ in range(n)]
        b = [10**9] * n
    elif kind == "zero":
        a = [rng.randint(1, 10**9) for _ in range(n // 2)]
        b = [rng.randint(1, 10**9) for _ in range(n // 2)]
        a, b = a + a, b + b
        n = len(a)
    else:
        a = [10**9] * n
        b = [2**29 - 1] * n
        a[0] = rng.randint(1, 1000)
print(n)
print(*a)
print(*b)
