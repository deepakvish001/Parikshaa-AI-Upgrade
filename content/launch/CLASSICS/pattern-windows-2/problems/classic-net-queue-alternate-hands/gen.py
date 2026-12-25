import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    s = "".join(rng.choice("01") for _ in range(n))
elif kind == "same":
    s = rng.choice("01") * n
elif kind == "half":
    s = "0" * (n // 2) + "1" * (n - n // 2)
elif kind == "alt":
    s = ("01" * n)[:n]
elif kind == "cut":
    base = ("01" * n)[:n]
    k = rng.randrange(n)
    s = base[k:] + base[:k]
elif kind == "late":
    k = rng.randrange(3 * n // 4, n) if n > 3 else 0
    base = ("01" * n)[:n]
    s = base[n - k:] + base[:n - k]
elif kind == "noisy":
    base = list(("01" * n)[:n])
    k = rng.randrange(n)
    base = base[k:] + base[:k]
    for _ in range(max(1, n // 20)):
        i = rng.randrange(n)
        base[i] = "1" if base[i] == "0" else "0"
    s = "".join(base)
else:
    t = []
    c = 0
    while len(t) < n:
        t += [str(c)] * rng.randrange(1, 6)
        c ^= 1
    s = "".join(t[:n])
print(s)
