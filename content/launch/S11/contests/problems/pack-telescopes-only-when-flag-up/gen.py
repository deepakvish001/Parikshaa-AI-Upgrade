import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, good = A[1], A[2], A[3]
if kind == "ring":
    size = n
elif kind == "tri":
    size = 3
elif kind == "half":
    size = max(3, n // 2)
else:
    size = rng.randint(3, n)
pairs = [(i, (i + 1) % size) for i in range(size)]
for i in range(size, n):
    if kind in ("tri", "half"):
        up = i - 1
    elif kind == "star":
        up = rng.randrange(size)
    else:
        up = rng.randrange(i)
    pairs.append((up, i))
name = list(range(1, n + 1))
if kind == "tri":
    name.reverse()
else:
    rng.shuffle(name)
inside = [set() for _ in range(n)]
for a, b in pairs:
    inside[a].add(b)
    inside[b].add(a)
if good in ("yes", "walk"):
    order = list(range(n))
    rng.shuffle(order)
    if good == "walk":
        order = list(range(n - 1, -1, -1))
    seen = set()
    flag = [0] * n
    for a in order:
        flag[a] = 1 - len(inside[a] & seen) % 2
        seen.add(a)
elif good == "round":
    flag = [0] * n
    for a in range(n - 1, size - 1, -1):
        flag[a] = rng.randint(0, 1)
    want = [1 - f for f in flag]
    for a, b in reversed(pairs[size:]):
        if not want[b]:
            want[a] ^= 1
    for a in range(size):
        if not want[a]:
            flag[a] ^= 1
elif good == "odd":
    flag = [rng.randint(0, 1) for _ in range(n)]
    if sum(flag) % 2 == 0:
        flag[rng.randrange(n)] ^= 1
else:
    flag = [rng.randint(0, 1) for _ in range(n)]
    if sum(flag) % 2:
        flag[rng.randrange(n)] ^= 1
out = [0] * n
for a in range(n):
    out[name[a] - 1] = flag[a]
print(n)
print(*out)
rng.shuffle(pairs)
for a, b in pairs:
    if rng.random() < 0.5:
        a, b = b, a
    print(name[a], name[b])
