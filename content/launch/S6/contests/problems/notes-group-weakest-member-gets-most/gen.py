import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, top, shape = A[1], A[2], A[3], A[4]
seen = {}
def add(x, y, w):
    if x == y or len(seen) >= m:
        return
    key = (x, y) if x < y else (y, x)
    if key not in seen:
        seen[key] = w
def clique(ids, w):
    for i in range(len(ids)):
        for j in range(i):
            add(ids[i], ids[j], w)
def fill(lo, hi, high):
    tries = 0
    while len(seen) < m and tries < 4 * m:
        add(rng.randint(lo, hi), rng.randint(lo, hi), rng.randint(1, high))
        tries += 1
label = perm(n)
if shape == "path":
    for i in range(n - 1):
        add(label[i], label[i + 1], top)
elif shape == "star":
    for i in range(1, n):
        add(label[0], label[i], rng.randint(1, top))
elif shape == "twins":
    k = 2
    while (k + 1) * k <= m and 2 * (k + 1) <= n:
        k += 1
    clique(label[:k], top)
    clique(label[k:2 * k], top)
    if 2 * k < n and k > 1:
        add(label[0], label[2 * k], 1)
elif shape == "dense":
    k = 2
    while (k + 1) * k // 2 <= m and k + 1 <= n:
        k += 1
    clique(label[:k], top)
    fill(1, n, 5)
elif shape == "lure":
    hub = label[0]
    for i in range(1, n // 2):
        add(hub, label[i], 1)
    k = 2
    while (k + 1) * k // 2 <= m - len(seen) and n // 2 + k + 1 <= n:
        k += 1
    clique(label[n // 2:n // 2 + k], top)
elif shape == "wheel":
    half = max(2, n // 2)
    for i in range(half):
        add(label[i], label[(i + 1) % half], top)
    for i in range(half, n):
        add(label[i], label[rng.randrange(half)], rng.randint(1, max(1, top - 1)))
    fill(1, n, top)
else:
    fill(1, n, top)
pairs = list(seen.items())
rng.shuffle(pairs)
print(n, len(pairs))
for (x, y), w in pairs:
    if rng.random() < 0.5:
        x, y = y, x
    print(x, y, w)
