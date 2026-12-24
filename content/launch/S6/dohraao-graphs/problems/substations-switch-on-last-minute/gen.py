import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
if kind == "chain":
    e = [(i, i + 1) for i in range(n - 1, 0, -1)]
    label = list(range(1, n + 1))
else:
    label = perm(n)
    seen = set()
    while len(seen) < min(m, n * (n - 1) // 2):
        a, b = rng.randint(1, n), rng.randint(1, n)
        if a != b:
            seen.add((min(a, b), max(a, b)))
    e = sorted(seen)
    rng.shuffle(e)
    if kind == "cycle" and e:
        a, b = e[0]
        if (b, a) not in seen:
            e.append((b, a))
print(n, len(e))
print(*arr(n, 1, 10000))
for a, b in e:
    print(label[a - 1], label[b - 1])
