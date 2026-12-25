import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def number(w):
    return str(rng.randint(1, 9)) + "".join(str(rng.randint(0, 9)) for _ in range(w - 1))


def vanishing(w, deep):
    half = w // 2
    digits = [rng.randint(1, 9)] + [rng.randint(0, 9) for _ in range(half - 1)]
    if deep:
        return "".join(map(str, digits + digits[::-1]))
    return "".join(str(d) * 2 for d in digits)


if kind == "small":
    a, b = rng.randint(1, 3000), rng.randint(1, 3000)
    lo, hi = str(min(a, b)), str(max(a, b))
elif kind == "near":
    x = int(vanishing(rng.choice([4, 6]), rng.random() < 0.7))
    lo = str(max(1, x - rng.randint(0, 3) * rng.randint(0, 60)))
    hi = str(x + rng.randint(0, 3) * rng.randint(0, 60))
elif kind == "large":
    w = A[2]
    a, b = int(number(w)), int(number(rng.randint(1, w)))
    lo, hi = str(min(a, b)), str(max(a, b))
elif kind == "deep":
    w = A[2]
    lo = "1"
    hi = vanishing(w, True)
elif kind == "bounds":
    w = A[2]
    a, b = vanishing(w, True), vanishing(w, False)
    lo, hi = sorted([a, b], key=int)
elif kind == "all":
    lo = "1"
    hi = "9" * A[2]
else:
    lo = "1" + "0" * (A[2] - 1)
    hi = "9" * A[2]
print(lo)
print(hi)
