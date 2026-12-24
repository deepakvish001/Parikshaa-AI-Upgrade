import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

b, g, m, length, digits = A[1], A[2], A[3], A[4], A[5]
pool = "0123456789"[:digits]
def word(low):
    return "".join(rng.choice(pool) for _ in range(rng.randint(low, length)))
spam = [word(max(1, min(m, length) - 1) if b < 30 else min(m, length)) for _ in range(b)]
bad = set(spam)
good = []
while len(good) < g:
    w = word(1 if b < 30 else length // 2 + 1)
    if w not in bad:
        good.append(w)
print(b, g, m)
print("\n".join(spam + good))
