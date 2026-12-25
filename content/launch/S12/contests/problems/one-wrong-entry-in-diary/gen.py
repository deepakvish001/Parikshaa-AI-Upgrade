import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, n, kind = A[1], A[2], A[3]
if kind == "random":
    k = rng.choice([1, 2, 3])
    d = arr(m, 1, k)
    r = arr(n, 1, k)
elif kind == "planted":
    k = rng.choice([2, 3, 5])
    r = arr(n, 1, k)
    pos = sorted(rng.sample(range(n), max(0, min(n, m - 1))))
    d = [r[p] for p in pos]
    while len(d) < m:
        d.insert(rng.randint(0, len(d)), rng.randint(1, k + 1))
elif kind == "full":
    k = rng.choice([2, 3, 100000])
    r = arr(n, 1, k)
    d = [r[p] for p in sorted(rng.sample(range(n), min(m, n)))]
    while len(d) < m:
        d.append(rng.randint(1, k))
elif kind == "same":
    d = [7] * m
    r = [7] * n
elif kind == "shortbyone":
    d = [5] * m
    r = [5] * max(1, m - 1) + [6] * max(0, n - m + 1)
    r = r[:n]
elif kind == "nothing":
    d = [1] * m
    r = [2] * n
elif kind == "badend":
    r = arr(n, 1, 50)
    d = [r[p] for p in sorted(rng.sample(range(n), min(m, n) - 1))]
    d += [99999] * (m - len(d))
elif kind == "badstart":
    r = arr(n, 1, 50)
    d = [99999] + [r[p] for p in sorted(rng.sample(range(n), min(m, n) - 1))]
    d += [99999] * (m - len(d))
elif kind == "runs":
    r = [1 + (j * 4 // n) for j in range(n)]
    d = sorted(arr(m - 1, 1, 4))
    d.insert(rng.randint(0, len(d)), rng.randint(1, 4))
elif kind == "swap":
    r = list(range(1, n + 1))
    d = [r[p] for p in sorted(rng.sample(range(n), min(m, n)))]
    i = rng.randrange(max(1, len(d) - 1))
    d[i:i + 2] = d[i:i + 2][::-1]
    while len(d) < m:
        d.append(n + 1)
print(len(d), len(r))
print(*d)
print(*r)
