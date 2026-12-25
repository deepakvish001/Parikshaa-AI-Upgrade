import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind, top = A[1], A[2], A[3], A[4]
a = arr(n, 1, top)
if kind == "equal":
    a = [top] * n
elif kind == "desc":
    a = sorted(a, reverse=True)
pairs = []
order = list(range(1, n + 1))
rng.shuffle(order)
for j in range(m):
    if kind == "path":
        i = j % (n - 1)
        pairs.append((order[i], order[i + 1]))
    elif kind == "star":
        pairs.append((order[0], order[1 + j % (n - 1)]))
    elif kind in ("equal", "forest") and j < n - 1:
        pairs.append((order[rng.randint(0, j)], order[j + 1]))
    elif kind == "halves" and n >= 4:
        h = n // 2
        side = order[:h] if j % 2 else order[h:]
        if j >= m - 3:
            pairs.append((order[rng.randint(0, h - 1)], order[rng.randint(h, n - 1)]))
        else:
            pairs.append(tuple(rng.sample(side, 2)))
    else:
        pairs.append(tuple(rng.sample(range(1, n + 1), 2)))
if kind == "shuffled":
    pairs = [(order[rng.randint(0, j)], order[j + 1]) for j in range(min(m, n - 1))]
    rng.shuffle(pairs)
print(n, len(pairs))
print(*a)
for u, v in pairs:
    print(u, v)
