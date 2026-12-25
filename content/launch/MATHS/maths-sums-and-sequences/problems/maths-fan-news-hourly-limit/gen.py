import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        n, s, k = rng.randint(1, 300), rng.randint(1, 10), rng.randint(1, 30)
    elif kind == "linear":
        k = rng.randint(1, 8)
        s = rng.randint(k, 20)
        n = rng.randint(1, 300)
    elif kind == "exact":
        k = rng.randint(1, 16)
        s = rng.randint(1, 4)
        known = s
        while known < k:
            known *= 2
        n = known + k * rng.randint(0, 10) + rng.choice([-1, 0, 1])
        n = max(1, n)
    elif kind == "early":
        n = rng.randint(1, 40)
        s = rng.randint(1, 5)
        k = rng.randint(40, 1000)
    elif kind == "start":
        s = rng.randint(1, 100)
        n = max(1, s - rng.randint(-3, 5))
        k = rng.randint(1, 100)
    elif kind == "slow":
        n = rng.randint(10**14, 10**15)
        s = rng.randint(1, 3)
        k = rng.randint(1, 5)
    elif kind == "big":
        n = rng.randint(10**14, 10**15)
        s = rng.randint(1, 10**9)
        k = rng.randint(10**8, 10**9)
    else:
        n = rng.randint(1, 10**15)
        s = rng.randint(1, 10**9)
        k = rng.randint(1, 10**9)
    print(n, s, k)
