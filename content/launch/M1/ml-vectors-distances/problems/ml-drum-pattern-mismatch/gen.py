import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "late", "order") else rng.randint(1, n)
    a = [0 if rng.random() < 0.3 else rng.randint(1, 9) for _ in range(m)]
    if kind == "silent":
        a = [0 if rng.random() < 0.8 else rng.randint(1, 9) for _ in range(m)]
    if kind == "late":
        b = a[-1:] + a[:-1]
    elif kind == "order":
        b = a[:]
        rng.shuffle(b)
    elif kind == "same":
        b = a[:]
    elif kind == "wild":
        b = [rng.randint(0, 9) for _ in range(m)]
    else:
        b = [rng.randint(0, 9) if rng.random() < 0.3 else x for x in a]
    out += [str(m), " ".join(map(str, a)), " ".join(map(str, b))]
print("\n".join(out))
