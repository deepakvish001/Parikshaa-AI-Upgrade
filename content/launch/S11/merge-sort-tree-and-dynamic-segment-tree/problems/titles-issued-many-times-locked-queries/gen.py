import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


from bisect import bisect_left
n, q, kind = A[1], A[2], A[3]
if kind == "tiny":
    m, t = rng.randint(1, 3), arr(n, 1, 3)
elif kind == "one":
    m, t = rng.randint(1, max(1, n // 2)), [10**9] * n
elif kind == "all":
    m, t = 1, arr(n, 1, max(2, n // 2))
elif kind == "distinct":
    m, t = rng.randint(1, 2), rng.sample(range(1, 10**9), n)
elif kind == "exact":
    m = max(2, n // 40) if n > 1000 else rng.randint(2, 4)
    t = []
    code = 0
    while len(t) < n:
        code += 1
        t += [code] * (m - (rng.random() < 0.4) + (rng.random() < 0.3))
    t = t[:n]
    if rng.random() < 0.5:
        rng.shuffle(t)
elif kind == "full":
    m, t = n, [5] * n
else:
    m, t = rng.randint(2, 6), arr(n, 1, max(1, n // 6))
size = 1
while size < n:
    size *= 2
enough = [[] for _ in range(2 * size)]
more = [[] for _ in range(2 * size)]
where = {}
for i, c in enumerate(t, 1):
    at = where.setdefault(c, [])
    at.append(i)
    k = len(at)
    enough[size + i - 1] = [at[k - m] if k >= m else 0]
    more[size + i - 1] = [at[k - m - 1] if k > m else 0]
for v in range(size - 1, 0, -1):
    enough[v] = sorted(enough[2 * v] + enough[2 * v + 1])
    more[v] = sorted(more[2 * v] + more[2 * v + 1])
print(n, q, m)
print(*t)
last = 0
for j in range(q):
    r0 = rng.random()
    if r0 < 0.45:
        l, r = rng.randint(1, min(n, 4)), n - rng.randint(0, min(n - 1, 3))
        l = min(l, r)
    elif r0 < 0.55:
        l = r = rng.randint(1, n)
    elif r0 < 0.75 and len(where) > 0:
        at = where[t[rng.randrange(n)]]
        i = rng.randrange(len(at))
        l, r = sorted([at[i], at[min(len(at) - 1, i + rng.choice([m - 1, max(0, m - 2), m]))]])
    else:
        l, r = sorted([rng.randint(1, n), rng.randint(1, n)])
    print(l ^ last, r ^ last)
    a, b, last = l - 1 + size, r + size, 0
    while a < b:
        if a & 1:
            last += len(enough[a]) - bisect_left(enough[a], l) - len(more[a]) + bisect_left(more[a], l)
            a += 1
        if b & 1:
            b -= 1
            last += len(enough[b]) - bisect_left(enough[b], l) - len(more[b]) + bisect_left(more[b], l)
        a //= 2
        b //= 2
