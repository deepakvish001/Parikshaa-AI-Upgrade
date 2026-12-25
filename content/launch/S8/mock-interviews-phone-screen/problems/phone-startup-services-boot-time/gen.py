"""Args: seed n m top mode
mode: dag (random rules with no circle), any (random rules), back (a chain numbered
      backwards), ladder (very many paths), tail (a circle with a long tail),
      hub (one service that many wait for and that waits for many).
"""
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


n, m, top, mode = A[1], A[2], A[3], A[4]
t = arr(n, max(1, top // 2), top)
if mode == "back":
    rules = [(i + 1, i) for i in range(1, n)]
elif mode == "ladder":
    # pairs of services, each waiting for both of the pair before: very many paths
    n = min(n, 2 * (m // 4))
    t = t[:n]
    rules = [(a, b) for i in range(1, n - 2, 2) for a in (i, i + 1) for b in (i + 2, i + 3)]
elif mode == "tail":
    # a circle of two, then a long chain that waits for it
    rules = [(1, 2), (2, 1)] + [(i, i + 1) for i in range(2, n)]
elif mode == "hub":
    # half of the services before one hub, half after it
    mid = n // 2
    rules = [(i, mid) for i in range(1, mid)] + [(mid, i) for i in range(mid + 1, n + 1)]
elif mode == "dag":
    order = perm(n)
    rules = []
    for _ in range(m if n > 1 else 0):
        i, j = sorted(rng.sample(range(n), 2))
        rules.append((order[i], order[j]))
else:
    rules = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
print(n, len(rules))
print(*t)
for a, b in rules:
    print(a, b)
