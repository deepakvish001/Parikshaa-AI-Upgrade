import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
big = 10 ** 4 if n > 100 else 2
if kind in ("ring", "oddring", "bigring"):
    size = n
elif kind in ("odd", "badodd"):
    size = rng.randrange(3, n + 1, 2)
elif kind in ("even", "badeven"):
    size = rng.randrange(4, n + 1, 2)
elif kind in ("tail", "star"):
    size = 3 if rng.random() < 0.3 else 4
elif kind == "half":
    size = n // 2 * 2 // 2 * 2 if n >= 8 else 4
    size = size // 2
    size += size % 2
else:
    size = rng.randint(3, n)
if kind in ("ring", "bigring") and size % 2:
    size -= 1
if kind == "oddring" and size % 2 == 0:
    size -= 1
size = max(3, min(n, size))
total = n if kind not in ("ring", "oddring", "bigring") else size
rods = []
for i in range(size):
    rods.append((i, (i + 1) % size))
for i in range(size, total):
    if kind == "tail":
        parent = i - 1
    elif kind == "star":
        parent = 0
    else:
        parent = rng.randrange(i)
    rods.append((parent, i))
n = total
colour = [None] * n
adj = [[] for _ in range(n)]
for a, b in rods:
    adj[a].append(b)
    adj[b].append(a)
colour[0] = 0
todo = [0]
while todo:
    a = todo.pop()
    for b in adj[a]:
        if colour[b] is None:
            colour[b] = 1 - colour[a]
            todo.append(b)
if kind in ("tail", "bigring"):
    hi = big if rng.random() < 0.5 else big - 1
    d = [hi if colour[i] == 0 else -hi for i in range(n)]
    if kind == "bigring":
        half = size // 2
        d = [big if i % 4 < 2 else -big for i in range(n)]
else:
    d = [rng.randint(-big, big) for _ in range(n)]
odd = size % 2 == 1
if odd:
    gap = sum(d) % 2
else:
    gap = sum(d[i] if colour[i] == 0 else -d[i] for i in range(n))
if odd and gap:
    i = rng.randrange(n)
    d[i] += -1 if d[i] > 0 else 1
elif not odd:
    order = list(range(n))
    rng.shuffle(order)
    for i in order:
        sign = 1 if colour[i] == 0 else -1
        new = max(-big, min(big, d[i] - sign * gap))
        gap -= sign * (d[i] - new)
        d[i] = new
if kind in ("badodd", "badeven", "oddring") and (kind != "oddring" or rng.random() < 0.3):
    i = rng.randrange(n)
    d[i] += -1 if d[i] > 0 else 1
label = perm(n)
pans = [0] * n
for i in range(n):
    pans[label[i] - 1] = d[i]
rng.shuffle(rods)
print(n)
print(*pans)
for a, b in rods:
    if rng.random() < 0.5:
        a, b = b, a
    print(label[a], label[b])
