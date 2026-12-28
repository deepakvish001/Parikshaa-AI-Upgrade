import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, H0, E0, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "yesno", "single")
    H = H0 if big else rng.randint(2, H0)
    E = E0 if big else rng.randint(1, E0)
    K = 3 if big else rng.randint(0, 3)
    if kind == "kits":
        K = rng.randint(1, 2)
    top = {"full": 1000, "yesno": 1000, "single": 1000, "skew": 1000}.get(kind, 9)
    weight = [rng.randint(1, top) if kind != "skew" or rng.random() < 0.3 else rng.randint(1, 5) for _ in range(H)]
    fixes = H if big else rng.randint(1, H)
    fix = [rng.randint(1, fixes) for _ in range(H)]
    if kind in ("yesno", "apart", "single"):
        fix = list(range(1, H + 1))
    dear = 10000 if big else 20
    out += ["%d %d %d" % (H, E, K), " ".join(map(str, weight)), " ".join(map(str, fix))]
    if K:
        lo, hi = (dear // 2, dear) if kind == "kits" else (1, dear)
        out.append(" ".join(str(rng.randint(lo, hi)) for _ in range(K)))
    order = rng.sample(range(H), H)
    for e in range(E):
        many = 2 if kind == "yesno" else rng.choice([2, 2, 3])
        row = [rng.randrange(many) for _ in range(H)]
        if kind in ("yesno", "one") and rng.random() < 0.5:
            row = [0] * H
            for h in rng.sample(range(H), min(H, rng.randint(1, 3 if big else 1))):
                row[h] = 1
        if kind == "single":
            row = [int(h == order[e % H]) for h in range(H)]
        if kind == "blur" and H > 1:
            row[1] = row[0]
            row[-1] = row[H // 2]
        k = rng.randint(0, K) if kind != "kits" else rng.randint(1, K)
        p = rng.randint(dear // 2, dear) if kind in ("yesno", "single") else rng.randint(1, dear if kind != "kits" else 6)
        out.append("%d %d " % (p, k) + " ".join(map(str, row)))
print("\n".join(out))
