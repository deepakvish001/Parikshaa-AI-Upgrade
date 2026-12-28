import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, s, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
BASE = ["hai", "ka", "ki", "aur", "nahi", "bina", "accha", "rang", "kapda", "ye", "bhi", "to", "saste", "bill"]


def cased(w):
    r = rng.random()
    return w if r < 0.6 else (w.upper() if r < 0.75 else w[0].upper() + w[1:])


def made(i):
    w = ""
    for _ in range(5):
        w += "abcdefghij"[i % 10]
        i //= 10
    return "w" + w


out = [str(t)]
for _ in range(t):
    if kind == "full":
        pool = [made(i) for i in range(30000)]
        text = [cased(rng.choice(pool)) for _ in range(n)]
        stop, keep = rng.sample(pool, s), rng.sample(pool, k)
    else:
        text = [cased(rng.choice(BASE)) for _ in range(rng.randint(0, n))]
        stop = [cased(rng.choice(BASE)) for _ in range(rng.randint(0, s))]
        keep = [cased(rng.choice(BASE)) for _ in range(rng.randint(0, k))]
        if kind == "all":
            stop, keep = list(BASE), []
        if kind == "saved":
            keep = [cased(w) for w in stop]
    for row in (text, stop, keep):
        out.append(" ".join([str(len(row))] + row))
print("\n".join(out))
