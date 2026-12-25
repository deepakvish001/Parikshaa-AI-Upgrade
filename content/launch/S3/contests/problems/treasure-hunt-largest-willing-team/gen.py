import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 10**6
def pair(a, b):
    a, b = max(1, min(a, top)), max(1, min(b, top))
    return (min(a, b), max(a, b))
if kind == "tiny":
    p = [pair(rng.randint(1, n), rng.randint(1, n)) for _ in range(n)]
elif kind == "narrow":
    p = []
    for _ in range(n):
        x = rng.randint(1, n + 1); p.append(pair(x, x + rng.randint(0, 1)))
elif kind == "island":
    k = rng.randint(max(1, n // 2), n)
    p = [(k, k)] * k + [pair(rng.randint(n, n + 3), rng.randint(n, n + 3)) for _ in range(n - k)]
    rng.shuffle(p)
elif kind == "twopeaks":
    k = max(1, (3 * n) // 4); j = min(2, n - k)
    p = [(k, k)] * k + [(1, 2)] * j + [(n + 1, n + 1)] * (n - k - j)
    rng.shuffle(p)
elif kind == "none":
    p = [(n + rng.randint(1, 3), top) for _ in range(n)]
    for i in range(0, n, 3):
        p[i] = (rng.randint(2, max(2, n)),) * 2
    if n >= 2:
        c = {}
        for i, (a, b) in enumerate(p):
            if a == b:
                c[a] = c.get(a, 0) + 1
                if c[a] >= a:
                    p[i] = (top, top)
elif kind == "all":
    p = [pair(1, rng.randint(n, top)) for _ in range(n)]
elif kind == "exactly":
    p = [(n, n)] * n
elif kind == "short":
    p = [(n, n)] * (n - 1) + [(1, max(1, n - 1))]
    rng.shuffle(p)
elif kind == "lowonly":
    p = [pair(rng.randint(1, n), top) for _ in range(n)]
elif kind == "capped":
    p = [(1, rng.randint(1, max(1, n // 3))) for _ in range(n)]
else:
    p = [pair(rng.randint(1, top), rng.randint(1, top)) for _ in range(n)]
print(n)
for a, b in p:
    print(a, b)
