import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

b, g, m, length, digits = A[1], A[2], A[3], A[4], A[5]
pool = "0123456789"[:digits]
# Args: seed b g m length digits [kind]. kind: zeros (every number starts with zeros, which count);
# stem (spam and customers share all but the last digits); onebad (all can be blocked except one spam
# number that starts a customer number); short (all can be blocked except one spam number shorter than m).
kind = A[6] if len(A) > 6 else ""
if kind:
    def digit(k):
        return "".join(rng.choice("0123456789") for _ in range(k))
    if kind == "zeros":
        pairs = rng.sample(range(10**6), b)
        spam = ["0" * (1 + i % 3) + "%06d" % x for i, x in enumerate(pairs)]
        seen = set(spam)
        good = []
        while len(good) < g:
            w = rng.choice(spam).lstrip("0") or "1"
            if w not in seen:
                good.append(w)
            else:
                good.append("1" + digit(8))
    elif kind == "stem":
        stem = digit(length - 6)
        picks = rng.sample(range(10**6), b + g)
        spam = [stem + "%06d" % x for x in picks[:b]]
        good = [stem + "%06d" % x for x in picks[b:]]
    else:
        spam = ["1" + digit(length - 1) for _ in range(b - 1)]
        good = ["2" + digit(length - 1) for _ in range(g - 1)]
        if kind == "onebad":
            last = "3" + digit(length - 2)
            spam.append(last)
            good.append(last + "5")
        else:
            spam.append("4" * (m - 1))
            good.append("2" * length)
    print(len(spam), len(good), m)
    print("\n".join(spam + good))
    sys.exit()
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
