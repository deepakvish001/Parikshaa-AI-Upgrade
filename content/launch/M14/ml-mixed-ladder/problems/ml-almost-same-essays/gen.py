import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, size, vocab, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "chain") else rng.randint(1, n)
    num, den = rng.choice([(1, 2), (1, 3), (3, 5), (2, 3), (1, 1), (1, 4)])
    common = rng.randint(2, 6) if kind == "mix" else rng.choice([3, 4, 5, 30]) if kind == "tie" else 30
    if kind == "chain":
        num, den, common = 3, 5, 12
    essays = []
    for i in range(m):
        if kind == "chain" and i % 40:
            old = essays[-1]
            e = old[1:] + [rng.randrange(vocab)]
        elif essays and kind != "chain" and rng.random() < 0.5:
            e = list(rng.choice(essays[-200:]))
            for _ in range(rng.randint(0, 2)):
                e[rng.randrange(len(e))] = rng.randrange(vocab)
            if rng.random() < 0.3 and len(e) > 1:
                e.pop()
        else:
            e = [rng.randrange(vocab) for _ in range(size if kind in ("full", "chain") else rng.randint(1, size))]
        essays.append(e)
    out.append("%d %d %d %d" % (m, num, den, common))
    for e in essays:
        f = e + [rng.choice(e)] if kind in ("mix", "tie") and rng.random() < 0.3 else list(e)
        rng.shuffle(f)
        out.append(" ".join(map(str, [len(f)] + f)))
print("\n".join(out))
