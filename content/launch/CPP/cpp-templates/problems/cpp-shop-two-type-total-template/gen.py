import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]


def paise():
    if kind == "half":
        return rng.choice(["2.5", "-2.5", "0.5", "-0.5", "1.75", "-1.75", "0.25", "3"])
    lim = 40000 if kind in ("big", "mix") else 16
    return "%.2f" % (rng.randint(-lim, lim) / 4)


def whole():
    lim = 10**9 if kind == "big" else 20
    return rng.randint(-lim, lim)


def word():
    return "".join(rng.choice("abcxyz") for _ in range(rng.randint(1, 10 if kind == "big" else 3)))


print(q)
for _ in range(q):
    k = rng.choice([4, 5] if kind == "half" else [1, 2, 3, 4, 5, 6, 7])
    if k == 1:
        print(k, whole(), paise())
    elif k in (2, 6):
        print(k, whole(), whole())
    elif k in (3, 7):
        print(k, word(), word())
    else:
        print(k, paise(), paise())
