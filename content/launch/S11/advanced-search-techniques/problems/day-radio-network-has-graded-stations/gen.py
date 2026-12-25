import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, q, kind = A[1], A[2], A[3], A[4]
top = 8
if kind in ("big", "bigchain", "bighalves", "bigstar", "biglate"):
    top = 10**9
h = arr(n, 1, top)
links = []
order = list(range(1, n + 1))
rng.shuffle(order)
if kind in ("chain", "bigchain"):
    links = [(order[i], order[i + 1]) for i in range(n - 1)]
    rng.shuffle(links)
elif kind == "bigstar":
    links = [(order[0], order[i]) for i in range(1, n)]
elif kind == "bighalves":
    step = 1
    while step < n:
        for i in range(0, n - step, 2 * step):
            links.append((order[i + rng.randrange(step)], order[min(n - 1, i + step + rng.randrange(step))]))
        step *= 2
elif kind == "biglate":
    links = [(order[0], order[0])] * max(0, m - n + 1) + [(order[i], order[i + 1]) for i in range(n - 1)]
while len(links) < m:
    links.append((rng.randint(1, n), rng.randint(1, n)))
links = links[:m]
print(n, len(links), q)
print(*h)
for u, v in links:
    print(u, v)
for j in range(q):
    a, b = sorted((rng.randint(1, top), rng.randint(1, top)))
    if rng.random() < 0.3:
        a, b = 1, top
    k = rng.randint(1, max(1, min(n, 5)))
    if kind.startswith("big"):
        share = (b - a) / top
        k = max(1, min(n, int(n * share * rng.choice([0.1, 0.5, 0.9, 1.0]))))
        if rng.random() < 0.2:
            v = rng.choice(h)
            a, b, k = v, v, 1
    print(rng.randint(1, n), a, b, k)
