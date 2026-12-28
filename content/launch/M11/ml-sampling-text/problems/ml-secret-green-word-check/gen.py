import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, V, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    size = n if kind in ("full", "loops") else rng.randint(2, n)
    if kind in ("full", "loops", "big"):
        m = rng.randint(1000000, 2000000000)
        g = max(1, int(m * rng.choice([0.25, 0.5, 0.1])))
    else:
        m = rng.randint(2, 12)
        g = rng.randint(1, m - 1)
    a, b, c = rng.randint(0, m - 1), rng.randint(0, m - 1), rng.randint(0, m - 1)
    names = [rng.randint(0, 1000000000) for _ in range(V)] if kind in ("full", "loops", "big") else list(range(V))
    words = [rng.choice(names)]
    phrase = [rng.choice(names) for _ in range(rng.randint(2, 40 if kind == "loops" else 4))]
    lo, hi = sorted([rng.randint(0, size), rng.randint(0, size)])
    while len(words) < size:
        if kind in ("loop", "loops") and rng.random() < 0.3:
            words += phrase
            continue
        y = rng.choice(names)
        if kind != "mix" and lo <= len(words) <= hi:
            for _ in range(3):
                if (a * words[-1] + b * y + c) % m < g:
                    break
                y = rng.choice(names)
        words.append(y)
    words = words[:size]
    w = rng.randint(1, size - 1)
    if kind in ("full", "loops"):
        w = min(size - 1, rng.randint(size // 4, size // 2))
    out += ["%d %d" % (size, w), "%d %d %d %d %d" % (a, b, c, m, g), " ".join(map(str, words))]
print("\n".join(out))
