import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, K, V, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
SEP = [" ", " ", " ", ", ", "! ", "-", "'", "...", " & "]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    k = K if full else rng.randint(1, K)
    nn = n if full else rng.randint(1, n)
    mm = m if full else rng.randint(1, m)
    base = ["".join(rng.choice("abcdeimnorstu0189") for _ in range(rng.randint(1, 3) if not full else rng.randint(3, 6))) for _ in range(V)]
    fresh = ["zz" + w for w in base[:max(1, V // 3)]]
    used = [c for c in range(k) if kind != "gaps" or rng.random() < 0.6] or [k - 1]
    likes = [[rng.choice(base) for _ in range(max(1, V // 4))] for _ in range(k)]

    def text(c, new):
        size = rng.randint(1, 5) if not full else rng.randint(4, 9)
        if kind == "same":
            size = 2
        ws = []
        for _ in range(size):
            pool = fresh if new and rng.random() < (0.6 if kind == "unseen" else 0.15) else (likes[c] if rng.random() < 0.6 else base)
            w = rng.choice(pool)
            ws += [w] * (rng.randint(2, 4) if kind == "repeat" and rng.random() < 0.5 else 1)
        s = ""
        for w in ws:
            style = rng.random()
            s += (w.upper() if style < 0.15 else w.capitalize() if style < 0.3 else w) + rng.choice(SEP)
        s = s.rstrip(" ")
        return s if not new or full or rng.random() > 0.08 else "?!"

    out.append("%d %d %d %g" % (nn, k, mm, rng.choice([0.01, 0.1, 0.5, 1, 1, 2, 10])))
    for _ in range(nn):
        c = rng.choice(used)
        out.append("%d %s" % (c, text(c, False)))
    for _ in range(mm):
        out.append(text(rng.randrange(k), True))
print("\n".join(out))
