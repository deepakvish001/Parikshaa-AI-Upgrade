import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
ab = "abc"
if kind == "same":
    p, t = "a" * m, "a" * n
elif kind == "runs":
    block = "a" * 30 + "b"
    p = (block * (m // 31 + 1))[:m]
    t = (block * (n // 31 + 1))[:n]
elif kind == "nested":
    s = "a"
    for c in "bcdefghijklmnopqrstuvwxyz":
        if len(s) >= max(m, n):
            break
        s = s + c + s
    s = (s * (max(m, n) // len(s) + 1))
    p, t = s[:m], s[:n]
else:
    if kind == "period":
        u = "".join(rng.choice("ab") for _ in range(rng.randint(1, 4)))
        p = (u * m)[:m]
    else:
        k = {"one": 1, "two": 2, "three": 3}[kind]
        p = "".join(rng.choice(ab[:k]) for _ in range(m))
    parts, have = [], 0
    while have < n:
        x = p[:rng.randint(1, m)] if rng.random() < 0.8 else rng.choice("ab")
        parts.append(x)
        have += len(x)
    t = "".join(parts)[:n]
print(p)
print(t)
print(q)
for i in range(q):
    if kind in ("same", "runs", "nested", "period") and rng.random() < 0.8:
        r = rng.randint(max(1, n - n // 4), n)
        top = 40 if rng.random() < 0.7 else r
        l = r - rng.randint(0, min(r, top) - 1)
    else:
        r = rng.randint(1, n)
        l = rng.randint(1, r)
    print(l, r)
