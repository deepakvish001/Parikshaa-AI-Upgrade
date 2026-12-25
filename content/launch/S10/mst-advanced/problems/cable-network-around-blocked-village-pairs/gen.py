import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, mode, top = A[1], A[2], A[3], A[4]
name = list(range(1, n + 1))
rng.shuffle(name)
a = [rng.randint(1, top) for _ in range(n)]
if mode == "same":
    a = [top] * n
pairs = set()


def block(p, q):
    if p != q and len(pairs) < k and (q, p) not in pairs:
        pairs.add((p, q))


if mode in ("trap", "trapclosed") and n >= 6:
    z, w, y = name[0], name[1], name[2]
    for t in name:
        a[t - 1] = rng.randint(1, top // 1000 + 1)
    a[w - 1], a[y - 1], a[z - 1] = top - 2, top - 1, top
    for t in name[3:]:
        block(w, t)
        block(z, t)
    block(w, y)
    if mode == "trapclosed":
        block(z, y)
elif mode in ("hub", "twohubs"):
    order = sorted(name, key=lambda t: a[t - 1])
    half = (n - 1) // 2
    hubs = order[:1] if mode == "hub" else order[:2]
    for h, hub in enumerate(hubs):
        others = [t for t in order if t not in hubs]
        rng.shuffle(others)
        for t in others[: k // len(hubs) - rng.randint(0, 1)]:
            block(hub, t)
elif mode == "alone":
    lone = name[0]
    a[lone - 1] = rng.choice([1, top])
    for t in name[1:]:
        block(lone, t)
elif mode == "halves":
    cut = 1
    while (cut + 1) * (n - cut - 1) <= k and cut + 1 <= n // 2:
        cut += 1
    for p in name[:cut]:
        for q in name[cut:]:
            block(p, q)
elif mode == "cheap":
    order = sorted(name, key=lambda t: a[t - 1])
    i = 0
    while i < n and len(pairs) < k:
        for q in range(i + 1, n):
            block(order[i], order[q])
            if len(pairs) >= k:
                break
        i += 1
if mode in ("rand", "same", "dense") or mode == "halves":
    want = len(pairs) + (k // 10 if mode == "halves" else k)
    tries = 0
    while len(pairs) < min(k, want) and tries < 4 * k and mode != "halves":
        p, q = rng.randint(1, n), rng.randint(1, n)
        block(p, q)
        tries += 1
out = sorted(pairs)
rng.shuffle(out)
print(n, len(out))
print(*a)
for p, q in out:
    if rng.random() < 0.5:
        p, q = q, p
    print(p, q)
