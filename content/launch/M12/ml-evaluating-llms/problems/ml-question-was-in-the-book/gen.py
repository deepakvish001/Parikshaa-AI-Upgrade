import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, w, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "leak")
    a = m if big else rng.randint(1, m)
    b = w if big else rng.randint(1, w)
    top = 99999 if kind == "full" else rng.choice([1, 2, 4, 9]) if kind != "leak" else 30
    n = rng.randint(6, 13) if kind == "full" else 9 if kind == "leak" else rng.randint(1, 4)
    text = [rng.randint(0, top) for _ in range(a)]
    page = [0]
    for _ in range(a - 1):
        page.append(page[-1] + (1 if rng.random() < (0.02 if big else 0.25) else 0))
    if kind == "onepage":
        page = [0] * a
    asks, owner, q = [], [], 0
    while len(asks) < b:
        size = min(b - len(asks), rng.randint(8, 30) if big else rng.randint(1, 9))
        words = [rng.randint(0, top) for _ in range(size)]
        if rng.random() < 0.6:
            cut = rng.randint(1, size)
            i, j = rng.randint(0, max(0, a - cut)), rng.randint(0, size - cut)
            words[j:j + cut] = text[i:i + cut]
            words = words[:size]
        asks += words
        owner += [q] * len(words)
        q += 1
    line = rng.choice([50, 100, 25, rng.randint(1, 100)])
    right = [1 if rng.random() < 0.6 else 0 for _ in range(q)]
    out.append("%d %d %d %d %d" % (a, len(asks), q, n, line))
    out += [" ".join(map(str, r)) for r in (text, page, asks, owner, right)]
print("\n".join(out))
