import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, rounds, hands, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
full = kind in ("full", "deep")
for _ in range(t):
    size = n if full else rng.randint(2, n)
    wide = {"full": 60, "deep": 4, "narrow": 2}.get(kind, 4)
    kids, depth, made, at = [], [0], 1, 0
    while at < made:
        k = 0
        if made < size and depth[at] < 12:
            low = 1 if at == 0 or full else 0
            if kind == "ends" and at and rng.random() < 0.5:
                k = 0
            else:
                k = min(size - made, rng.randint(low, wide))
        kids.append(k)
        depth += [depth[at] + 1] * k
        made += k
        at += 1
    prior = ["1"]
    for k in kids:
        raw = [rng.choice([1, 1, 2, 3]) if kind == "ties" else rng.random() ** 2 + 0.01 for _ in range(k)]
        for x in raw:
            prior.append("%.4f" % min(1, x / sum(raw)))
    value = ["%.2f" % (rng.choice([-1, 0, 1, 0.5]) if kind == "ties" else rng.uniform(-1, 1)) for _ in range(made)]
    r = rounds if full else rng.randint(1, rounds)
    h = hands if full else rng.randint(1, hands)
    lost = rng.choice([1, 3]) if full else rng.randint(0, 5)
    out.append("%d %d %d %d %s" % (made, r, h, lost, rng.choice([0.5, 1, 1.5, 2.5])))
    out += [" ".join(map(str, kids)), " ".join(prior), " ".join(value)]
print("\n".join(out))
