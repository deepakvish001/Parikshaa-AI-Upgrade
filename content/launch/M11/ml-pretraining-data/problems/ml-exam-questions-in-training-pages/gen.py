import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, scale, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = rng.randint(1, 5) if kind != "repeat" else rng.randint(1, 2)
    vocab = rng.choice([2, 3, 5, 20, 1000]) if kind in ("mix", "repeat") else rng.choice([30, 1000])
    if kind == "repeat":
        vocab = rng.choice([2, 3])
    lo_tok = rng.choice([0, 1000 - vocab])
    P = rng.randint(1, max(1, scale // 10)) if kind != "big" else scale // 50
    Q = rng.randint(1, max(1, scale // 10)) if kind != "big" else scale // 50
    pages = []
    for _ in range(P):
        n = rng.randint(1, 3 * m + 6) if kind != "big" else rng.randint(20, 80)
        pages.append([lo_tok + rng.randrange(vocab) for _ in range(n)])
    items, right = [], []
    for _ in range(Q):
        n = rng.randint(m, m + 8) if kind != "big" else rng.randint(m, 40)
        r = rng.random()
        if kind == "cross" and len(pages) > 1 and r < 0.6:
            i = rng.randrange(len(pages) - 1)
            a, b = pages[i][-rng.randint(1, len(pages[i])):], pages[i + 1][:rng.randint(1, len(pages[i + 1]))]
            it = (a + b)[:200]
        elif kind == "allflag" or r < 0.5:
            pg = rng.choice(pages)
            s = rng.randrange(len(pg))
            it = pg[s:s + n]
            if kind != "allflag":
                for _ in range(rng.randint(0, 2)):
                    if it:
                        it[rng.randrange(len(it))] = lo_tok + rng.randrange(vocab)
        else:
            it = [lo_tok + rng.randrange(vocab) for _ in range(n)]
        while len(it) < m:
            it.append(lo_tok + rng.randrange(vocab))
        items.append(it)
        right.append(1 if rng.random() < 0.6 else 0)
    tau = 1 if kind == "allflag" and rng.random() < 0.3 else rng.choice([1, 25, 50, 80, 100, rng.randint(1, 100)])
    if kind == "allflag":
        tau = rng.choice([1, 50, 100])
    out.append("%d %d %d %d" % (P, Q, m, tau))
    out += ["%d %s" % (len(p), " ".join(map(str, p))) for p in pages]
    out += ["%d %d %s" % (r, len(it), " ".join(map(str, it))) for r, it in zip(right, items)]
print("\n".join(out))
