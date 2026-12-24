import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode, top = A[1], A[2], A[3]
print(n)
if mode == 1:
    # one long chain written backwards: part i needs part i + 1
    for i in range(1, n + 1):
        if i < n:
            print(rng.randint(top // 2 + 1, top), 1, 1, i + 1)
        else:
            print(rng.randint(top // 2 + 1, top), 0, 0)
else:
    budget = 60000
    for i in range(1, n + 1):
        m = rng.randint(0, min(3, n - 1, budget))
        if mode == 0 and i > 1:
            m = min(m, i - 1)
            src = rng.sample(range(1, i), m)
        elif mode == 0:
            m, src = 0, []
        else:
            src = [s if s < i else s + 1 for s in rng.sample(range(1, n), m)]
        budget -= m
        k = rng.randint(min(1, m), m)
        if mode == 2 and rng.randrange(5) == 0:
            k = 0
        print(rng.randint(1, top), k, m, *src)
