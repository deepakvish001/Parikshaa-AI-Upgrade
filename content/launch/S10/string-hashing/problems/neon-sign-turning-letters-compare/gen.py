import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "flat":
    s = "a" * n
elif kind == "ramp":
    s = "".join(chr(97 + i % 26) for i in range(n))
elif kind == "period":
    w = "".join(rng.choice("abz") for _ in range(rng.randint(1, 3)))
    s = (w * n)[:n]
else:
    s = "".join(rng.choice("abcz" if kind == "few" else "abcdefghijklmnopqrstuvwxyz") for _ in range(n))
print(n, q)
print(s)
for i in range(q):
    ask = i == q - 1 or rng.random() < 0.55
    if ask:
        if kind == "long":
            L = rng.randint(n // 2, n - 1)
        else:
            L = rng.randint(1, n)
        a = rng.randint(1, n - L + 1)
        b = rng.randint(1, n - L + 1)
        print(2, a, b, L)
    else:
        if kind == "long" or (kind in ("flat", "period") and rng.random() < 0.4):
            l, r = 1, n
        else:
            l = rng.randint(1, n)
            r = rng.randint(l, min(n, l + rng.choice([0, 1, n])))
        print(1, l, r, rng.choice([1, 2, 24, 25]) if kind != "any" else rng.randint(1, 25))
