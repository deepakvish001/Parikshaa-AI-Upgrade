import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    total = n if kind in ("full", "long") else rng.randint(1, n)
    top = 999 if kind in ("full", "long") else rng.choice([1, 2, 4, 9])
    a = rng.choice([0.01, 0.05]) if kind in ("full", "long") else rng.choice([0.02, 0.1, 0.25, 0.5, 1])
    if kind == "all":
        a = 1
    w = 5 if kind in ("full", "long") else rng.randint(1, 5)
    parts, left = [], total
    while left:
        k = left if kind == "long" else min(left, rng.randint(1, 30 if kind == "full" else 7))
        if kind == "single":
            k = 1
        parts.append(k)
        left -= k
    text = [int(top * rng.random() ** 3) for _ in range(total)]
    count = {}
    for x in text:
        count[x] = count.get(x, 0) + 1
    out.append("%d %s %d" % (len(parts), a, w))
    at = 0
    for k in parts:
        words = text[at:at + k]
        at += k
        us = []
        for x in words:
            u = rng.randint(0, 9999) / 10000
            while abs(u - (a * total / count[x]) ** 0.5) < 1e-7:
                u = rng.randint(0, 9999) / 10000
            us.append(u)
        out += ["%d %s" % (k, " ".join(map(str, words))), " ".join("%.4f" % u for u in us)]
print("\n".join(out))
