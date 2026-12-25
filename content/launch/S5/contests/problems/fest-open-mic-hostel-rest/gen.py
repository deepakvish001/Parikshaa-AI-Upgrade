import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = n > 1000
T = 10**9
def hid(x):
    return (x * 7919 + 13) % 999999937 + 1
if kind == "random":
    k = rng.randint(0, 5)
    t = sorted(rng.randint(0, 2 * n) for _ in range(n))
    h = [hid(rng.randint(1, max(2, n // 3))) for _ in range(n)]
elif kind == "dense":
    k = rng.randint(1, 4)
    t = [0] * n
    h = [rng.randint(1, 4) for _ in range(n)]
elif kind == "nok":
    k = 0
    t = sorted(rng.randint(0, n) for _ in range(n))
    h = [rng.randint(1, 3) for _ in range(n)]
elif kind == "one":
    k = T if big else rng.randint(1, 20)
    t = [0] * n
    h = [T] * n
elif kind == "onespread":
    k = 3 if not big else 10**5
    t = sorted(rng.randint(0, 5 * n) for _ in range(n))
    h = [5] * n
elif kind == "distinct":
    k = T
    t = sorted(rng.randint(0, 2 * n) for _ in range(n))
    h = [hid(i) for i in range(n)]
elif kind == "gaps":
    k = rng.randint(2, 30)
    t = []
    at = 0
    for _ in range(n):
        at += rng.choice([0, 0, 1, rng.randint(2, 12)])
        t.append(at)
    h = [rng.randint(1, 3) for _ in range(n)]
elif kind == "late":
    k = rng.randint(3, 9)
    t = sorted([T - rng.randint(0, 3 * n) for _ in range(n)])
    h = [rng.randint(1, 3) for _ in range(n)]
elif kind == "blocks":
    k = rng.randint(2, 8) if not big else n
    t = [0] * n
    parts = 6 if not big else 100
    h = sorted(rng.randint(1, parts) for _ in range(n))
elif kind == "mixed":
    k = T
    t = [0] * n
    h = [1 if i % 2 == 0 else hid(i) for i in range(n)]
else:
    k = n // 2
    t = sorted(rng.randint(0, n) for _ in range(n))
    h = [rng.randint(1, max(2, int(n ** 0.5))) for _ in range(n)]
print(n, k)
for a, b in zip(t, h):
    print(a, b)
