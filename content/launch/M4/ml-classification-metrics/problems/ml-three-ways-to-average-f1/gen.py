import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    kk = k if kind in ("full", "gaps") else rng.randint(2, k)
    pool = list(range(kk))
    if kind == "gaps":
        pool = rng.sample(pool, rng.randint(1, max(1, kk // 2)))
    if kind == "apart":
        rng.shuffle(pool)
        cut = rng.randint(1, kk - 1)
        left, right = pool[:cut], pool[max(0, cut - 1):]
    else:
        left = right = pool
    right_share = rng.choice([0.3, 0.7, 0.95])
    truth, guess = [], []
    for _ in range(m):
        if kind == "rare":
            a = 0 if rng.random() < 0.8 else rng.choice(left)
        else:
            a = rng.choice(left)
        b = a if kind != "apart" and rng.random() < right_share else rng.choice(right)
        truth.append(a)
        guess.append(b)
    out += ["%d %d" % (m, kk), " ".join(map(str, truth)), " ".join(map(str, guess))]
print("\n".join(out))
