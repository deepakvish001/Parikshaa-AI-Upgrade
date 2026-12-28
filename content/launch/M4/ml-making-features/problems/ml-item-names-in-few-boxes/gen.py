import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, N, n, k, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
AZ = "abcdefghijklmnopqrstuvwxyz"
SHOP = "atta dal tel ghee rice suji poha maida besan chai gur oil jeera haldi namak sabun rai til".split()


def word(lo, hi):
    return "".join(rng.choice(AZ) for _ in range(rng.randint(lo, hi)))


def twins(count):
    goal = rng.randint(100, 10006)
    out = []
    for _ in range(60000):
        w = word(2, 9)
        h = 0
        for c in w:
            h = (37 * h + ord(c) - 96) % 10007
        last = (goal - 37 * h) % 10007
        if 1 <= last <= 26:
            out.append(w + AZ[last - 1])
            if len(out) == count:
                break
    return out


pairs = twins(12) if kind == "twins" else []
out = [str(t)]
for _ in range(t):
    fixed = kind in ("full", "one", "wide")
    a, b, c, d = (T, N, n, k) if fixed else (rng.randint(1, T), rng.randint(1, N), rng.randint(1, n), rng.randint(1, k))
    if kind == "twins":
        pool = pairs + SHOP[:3]
    elif kind in ("full", "wide"):
        pool = [word(1, 10) for _ in range(3000)]
    elif kind == "short":
        pool = [word(1, 2) for _ in range(6)]
    elif kind == "long":
        pool = [word(9, 10) for _ in range(6)]
    else:
        pool = SHOP
    known = pool if rng.random() < 0.5 else pool[:max(1, len(pool) // 2)]
    out.append("%d %d %d %d" % (a, b, c, d))
    out.append(" ".join(rng.choice(known) for _ in range(a)))
    out.append(" ".join(rng.choice(pool) for _ in range(b)))
    out.append(" ".join(str(0 if kind == "one" else rng.randrange(c)) for _ in range(b)))
    out.append(" ".join(str(rng.randint(1, 1000 if fixed else 9)) for _ in range(b)))
print("\n".join(out))
