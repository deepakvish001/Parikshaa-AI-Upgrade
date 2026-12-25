import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
T = 10**6
P = 10**6
qs = None
if kind == "tiny":
    k, d = rng.randint(1, 3), rng.randint(0, 6)
    times = sorted(arr(n, 0, 12))
    phones = arr(n, 1, 3)
elif kind == "one":
    k, d = rng.randint(2, 4), rng.randint(1, 8)
    times = sorted(arr(n, 0, 3 * n))
    phones = [5] * n
elif kind == "burst":
    k, d = rng.randint(2, 3), 2
    times, t = [], 0
    for i in range(n):
        t += rng.choice([0, 1, 1, 9])
        times.append(t)
    phones = arr(n, 1, 3)
elif kind == "same":
    k, d = rng.randint(2, 4), 0
    times = sorted(arr(n, 0, max(1, n // 3)))
    phones = arr(n, 1, 2)
elif kind == "k1":
    k, d = 1, rng.randint(0, 3)
    times = sorted(arr(n, 0, 10))
    phones = arr(n, 1, max(1, n // 2))
elif kind == "random":
    k, d = 3, T // 20
    times = sorted(arr(n, 0, T))
    phones = arr(n, 1, max(1, n // 30))
elif kind == "wide":
    k, d = 2, 4000
    times = sorted(arr(n, 0, T))
    phones = [P - x for x in arr(n, 0, n // 3)]
elif kind == "far":
    k, d = 2, 5
    times = [i * 30 for i in range(n)]
    phones = arr(n, 1, 50)
    for i in range(0, n // 3, 7):
        phones[i + 1] = phones[i]
        times[i + 1] = times[i] + 1
elif kind == "bigk":
    k, d = n // 2, T
    times = sorted(arr(n, 0, T))
    phones = [1 if rng.random() < 0.7 else 2 for _ in range(n)]
elif kind == "distinct":
    k, d = 1, 0
    times = sorted(arr(n, 0, T))
    phones = [P - i for i in range(n)]
    rng.shuffle(phones)
else:
    k, d = 2, 0
    times = [T] * n
    m = n // 2
    phones = [i + 1 for i in range(m)] + [i + 1 for i in range(n - m)]
    qs = [(rng.randint(1, 20), rng.randint(n - 20, n)) for _ in range(q)]
if qs is None:
    qs = []
    for j in range(q):
        l = rng.randint(1, n)
        r = rng.randint(1, n)
        if kind in ("random", "wide", "distinct", "bigk") and j % 2 == 0:
            l, r = rng.randint(1, n // 10), rng.randint(n - n // 10, n)
        qs.append((min(l, r), max(l, r)))
print(n, q, k, d)
for t, p in zip(times, phones):
    print(t, p)
for l, r in qs:
    print(l, r)
