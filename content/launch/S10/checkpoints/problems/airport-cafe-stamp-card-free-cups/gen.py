import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, d, last, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "random":
    t = sorted(rng.randint(1, last) for _ in range(n))
elif kind == "same":
    t = [last] * n
elif kind == "every":
    t = [min(last, i + 1) for i in range(n)]
elif kind == "edge":
    t = [1]
    while len(t) < n:
        t.append(min(last, t[-1] + rng.choice([0, 1, d - 1, d, d + 1])))
    t = sorted(max(1, x) for x in t)
elif kind == "bursts":
    t = []
    day = 1
    while len(t) < n:
        size = rng.randint(1, k + 2)
        t += [day] * size
        day = min(last, day + rng.randint(1, max(1, d)))
    t = sorted(t[:n])
else:
    t = sorted(rng.randint(max(1, last - 3 * d), last) for _ in range(n))
    t[0] = 1
    t.sort()
print(n, k, d)
print(*t)
