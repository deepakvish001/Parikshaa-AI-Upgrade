import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, cm, am = A[1], A[2], A[3]
c = rng.randint(1, cm)
s = rng.randint(0, c)
a = rng.randint(0, am)
d = rng.randint(0, am)
if kind == "balanced":
    a = d = rng.randint(am // 2, am)
elif kind == "tight":
    c = 1
    s = rng.randint(0, 1)
    a = rng.randint(am // 2, am)
    d = max(0, min(am, a + s - rng.randint(0, 1)))
elif kind == "fit":
    c = rng.randint(1, cm)
    s = rng.randint(0, c)
    d = rng.randint(am // 3, am)
    a = max(0, min(am, d + rng.randint(0, c) - s))
elif kind == "from_empty":
    s = 0
    a = rng.randint(am // 2, am)
    d = max(0, a - rng.randint(0, c))
elif kind == "from_full":
    s = c
    d = rng.randint(am // 2, am)
    a = max(0, d - rng.randint(0, c))
elif kind == "narrow":
    c = rng.randint(2, 3)
    s = rng.randint(0, c)
    d = rng.randint(am // 2, am)
    a = max(0, min(am, d + rng.randint(0, c) - s))
elif kind == "big_c":
    c = cm
    s = rng.randint(0, c)
    a = rng.randint(am // 2, am)
    d = rng.randint(am // 2, am)
elif kind == "exact":
    c = rng.randint(2, max(2, min(cm, am // 2)))
    s = rng.randint(0, c)
    a = c - s + c
    d = c
    a = min(a, am)
    d = min(d, am)
elif kind == "impossible":
    s = 0
    d = rng.randint(1, am)
    a = rng.randint(0, d - 1)
elif kind == "max":
    c = cm
    a = d = am
    s = rng.randint(0, c)
print(c, s, a, d)
