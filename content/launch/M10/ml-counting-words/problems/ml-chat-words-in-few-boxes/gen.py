import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def word():
    if kind == "short":
        return rng.choice("abcdefgh")
    return "".join(rng.choice("abcdeghiklmnoprstuy0123456789") for _ in range(rng.randint(1, 12)))


for _ in range(t):
    big = kind in ("full", "many")
    k = n if big else rng.randint(1, n)
    size = {"full": 1000, "many": 7}.get(kind) or rng.randint(1, 9)
    pool = [word() for _ in range(20000 if kind == "many" else 3000 if big else rng.randint(1, 12))]
    out.append("%d %d" % (k, size))
    for _ in range(k):
        c = m if big else rng.randint(0, m)
        chat = [rng.choice(pool) for _ in range(c)]
        out.append(" ".join([str(c)] + chat))
print("\n".join(out))
