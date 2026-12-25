import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, m, n, kind = A[0], A[1], A[2], A[3]
abc = "abcdefghijklmnopqrstuvwxyz"


def word(pool, lo, hi):
    return "".join(rng.choice(pool) for _ in range(rng.randint(lo, hi)))


if kind == "few":
    pool = abc[:4]
    target = word(pool, m, m)
    sheets = [word(pool, 1, 3) for _ in range(n)]
elif kind == "mix":
    pool = abc[:6]
    target = word(pool, m, m)
    sheets = [word(pool + "xy", 1, 5) for _ in range(n)]
elif kind == "same":
    target = "a" * m
    sheets = ["a" * rng.randint(1, 4) + word("bc", 0, 3) for _ in range(n)]
elif kind == "distinct":
    target = "".join(rng.sample(abc, m))
    sheets = [word(target, 2, 5) for _ in range(n)]
elif kind == "hole":
    pool = abc[:5]
    target = word(pool, m - 1, m - 1) + "z"
    sheets = [word(pool, 1, 6) for _ in range(n)]
elif kind == "trap":
    pool = "".join(rng.sample(abc, 6))
    a, b, c, d, e, f = pool
    target = pool
    sheets = [a + b + c + d, a + b + e, c + d + f] + [word(pool, 1, 2) for _ in range(max(0, n - 3))]
    sheets = sheets[:n]
    rng.shuffle(sheets)
elif kind == "ones":
    target = "a" * m
    others = abc[1:]
    sheets = ["a" + "".join(rng.sample(others, 9)) for _ in range(n)]
elif kind == "dense":
    target = "".join(rng.sample(abc, m))
    sheets = [word(target, 10, 10) for _ in range(n)]
else:
    pool = abc[:m]
    target = "".join(rng.sample(pool, m))
    sheets = [word(pool, 1, 2) for _ in range(n)]
print(target)
print(len(sheets))
for s in sheets:
    print(s)
