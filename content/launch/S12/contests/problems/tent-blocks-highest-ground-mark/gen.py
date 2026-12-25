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


n, w, q, kind = A[1], A[2], A[3], A[4]
w = min(w, n)
top = 10**9 if n > 1000 else 9
if kind == "random":
    h = arr(n, 1, top)
elif kind == "two":
    h = [rng.choice((1, top)) for _ in range(n)]
elif kind == "equal":
    h = [top] * n
elif kind == "rising":
    h = sorted(arr(n, 1, top))
elif kind == "falling":
    h = sorted(arr(n, 1, top), reverse=True)
elif kind == "distinct":
    h = perm(n)
elif kind == "dips":
    h = [rng.randint(top // 2, top) for _ in range(n)]
    gap = rng.randint(max(2, w), max(3, 3 * w))
    for p in range(gap - 1, n, gap):
        h[p] = rng.randint(1, max(1, top // 3))
elif kind == "runs":
    h = []
    while len(h) < n:
        h += [rng.randint(1, top)] * rng.randint(1, max(2, 2 * w))
    h = h[:n]


def ask():
    if rng.random() < (0.7 if n > 1000 else 0.4):
        l = rng.randint(1, max(1, n // 6))
        r = rng.randint(max(l, n - n // 6), n)
    else:
        l, r = rng.randint(1, n), rng.randint(1, n)
        l, r = min(l, r), max(l, r)
    most = (r - l + 1) // w
    if most == 0 or rng.random() < 0.1:
        k = min(n, most + 1)
    elif rng.random() < 0.3:
        k = most
    else:
        k = rng.randint(1, most)
    return l, r, k


print(n, w, q)
print(*h)
for _ in range(q):
    print(*ask())
