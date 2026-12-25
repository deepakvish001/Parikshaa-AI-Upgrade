import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
x = [0] * (n + 1)
for i in range(1, n + 1):
    if kind in ("zeros", "bipzero"):
        x[i] = rng.choice([0, 0, 0, 1, top // 2])
    else:
        x[i] = rng.randint(0, top // 2)
out = []


def pair():
    u = rng.randint(1, n)
    v = rng.randint(1, n)
    if kind in ("bip", "bipzero", "biptrue"):
        if n > 1:
            v = rng.randrange(1 + u % 2, n + 1, 2)
    return u, v


if kind in ("path", "pathbad", "pathodd"):
    order = list(range(1, n + 1))
    if rng.random() < 0.5:
        order.reverse()
    for a, b in zip(order, order[1:]):
        out.append((a, b, x[a] + x[b]))
    while len(out) < m - 1:
        out.append(out[rng.randrange(len(out))])
    a, b = order[0], order[-1]
    if kind == "path":
        out.append(out[0])
    elif kind == "pathbad":
        if n % 2 == 1:
            b = order[-2]
        out.append((a, b, x[a] + x[b] + 1))
    else:
        b = order[2]
        out.append((a, b, x[a] + x[b] + 1))
elif kind == "star":
    for i in range(m):
        v = rng.randint(2, n)
        out.append((1, v, x[1] + x[v]))
    out[-1] = (out[0][0], out[0][1], out[0][2] + 1)
elif kind == "random":
    for _ in range(m):
        out.append((rng.randint(1, n), rng.randint(1, n), rng.randint(0, top)))
else:
    for _ in range(m):
        u, v = pair()
        out.append((u, v, x[u] + x[v]))
    if kind not in ("true", "biptrue"):
        for _ in range(1 + m // 1000 if kind != "late" else 1):
            i = rng.randrange(m // 2, m)
            u, v, t = out[i]
            step = rng.choice([1, 2, -1, -2, top // 2, -(top // 2)])
            out[i] = (u, v, min(10**9, max(0, t + step)))
print(n, len(out))
for row in out:
    print(*row)
