import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, w, size, letters, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    names = rng.sample(range(256), letters)
    want = m if kind in ("full", "deep") else rng.randint(1, m)
    count = w if kind in ("full", "deep") else rng.randint(1, w)
    pieces, rows, seen = list(names), [], set()
    pool = rng.sample(range(256, 100000), want)
    for i in range(want):
        for _ in range(30):
            pair = (rng.choice(pieces), rng.choice(pieces)) if rng.random() < 0.6 else (rng.choice(names), rng.choice(names))
            if pair not in seen:
                break
        else:
            continue
        seen.add(pair)
        new = rng.choice(pieces) if kind == "same" and rng.random() < 0.3 else pool[i]
        if new < 256:
            new = pool[i]
        rows.append((pair[0], pair[1], new))
        pieces.append(new)
    if kind in ("mixed", "same", "deep"):
        rng.shuffle(rows)
    words = []
    for _ in range(count):
        n = size if kind == "deep" else rng.randint(1, size)
        if kind == "full" and words and rng.random() < 0.5:
            words.append(rng.choice(words))
        elif kind == "runs":
            words.append([x for _ in range(n) for x in [rng.choice(names)] * rng.randint(1, 4)][:size])
        else:
            words.append([rng.choice(names) for _ in range(n)])
    out.append("%d %d" % (len(rows), len(words)))
    out += ["%d %d %d" % r for r in rows]
    out += [" ".join(map(str, [len(x)] + x)) for x in words]
print("\n".join(out))
