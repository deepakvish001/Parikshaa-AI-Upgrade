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


n, q, kind, ask = A[1], A[2], A[3], A[4]
if kind == "random":
    a = arr(n, 1, n)
elif kind == "few":
    a = arr(n, 1, min(n, 5))
elif kind == "perm":
    a = perm(n)
elif kind == "sorted":
    a = list(range(1, n + 1))
elif kind == "reversed":
    a = list(range(n, 0, -1))
elif kind == "equal":
    a = [rng.randint(1, n)] * n
elif kind == "oddeven":
    a = list(range(1, n + 1, 2)) + list(range(2, n + 1, 2))
elif kind == "gaps":
    a = [2 * rng.randint(0, (n - 1) // 2) + 1 for _ in range(n)]
elif kind == "zigzag":
    half = max(1, n // 2)
    a = [(i // 2) % half + 1 if i % 2 == 0 else half + 1 - ((i // 2) % half + 1) + 1 for i in range(n)]
    a = [min(n, max(1, v)) for v in a]
# the answers are needed to lock the questions: a Fenwick tree over left ends, moved right one box at a time
wanted = []
for _ in range(q):
    if ask == "full":
        l, r = rng.randint(1, min(n, 3)), n - rng.randint(0, min(n - 1, 2))
    elif ask == "short":
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 3))
    elif ask == "long":
        l, r = rng.randint(1, max(1, n // 8)), rng.randint(n - n // 8, n)
    elif ask == "half":
        l = rng.randint(1, max(1, n // 2))
        r = min(n, l + n // 2)
    else:
        l, r = rng.randint(1, n), rng.randint(1, n)
    wanted.append((min(l, r), max(l, r)))
by_end = {}
for j, (l, r) in enumerate(wanted):
    by_end.setdefault(r, []).append(j)
tree = [0] * (n + 1)


def change(pos, delta):
    # suffix sums: walk down the indexes
    while pos > 0:
        tree[pos] += delta
        pos &= pos - 1


def total(l):
    s = 0
    while l <= n:
        s += tree[l]
        l += l & -l
    return s


last = [0] * (n + 2)
answer = [0] * q
for r in range(1, n + 1):
    v = a[r - 1]
    for w in (v, v - 1):
        if w >= 1 and last[w] > last[w + 1]:
            change(last[w], -1)
            change(last[w + 1], 1)
    last[v] = r
    change(r, 1)
    change(last[v + 1], -1)
    for j in by_end.get(r, []):
        answer[j] = total(wanted[j][0])
print(n, q)
print(*a)
previous = 0
for j, (l, r) in enumerate(wanted):
    x = (l - 1 - previous) % n
    y = (r - 1 - previous) % n
    if rng.random() < 0.5:
        x, y = y, x
    print(x, y)
    previous = answer[j]
