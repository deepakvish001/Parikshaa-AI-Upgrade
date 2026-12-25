import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        print(rng.randint(1, 600), rng.randint(1, 8))
    elif kind == "exact":
        a = rng.randint(1, 30 if t < 100 else 100000)
        m = rng.randint(1, 20 if t < 100 else 40000)
        s = lambda x: x * (x + 1) * (2 * x + 1) // 6
        print(max(1, s(a - 1 + m) - s(a - 1) - rng.choice([0, 0, 1])), a)
    elif kind == "tiny":
        a = rng.randint(1, 20)
        print(max(1, a * a + rng.randint(-2, 2)), a)
    elif kind == "big":
        print(rng.randint(10**14, 10**15), rng.randint(1, 10**5))
    elif kind == "max":
        print(10**15 - rng.randint(0, 5), rng.choice([1, 2, 10**5, 10**5 - 1]))
    else:
        print(rng.randint(1, 10**12), rng.randint(1, 10**5))
