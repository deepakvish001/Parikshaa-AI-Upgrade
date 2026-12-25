import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def word(bits):
    return "".join("L" if b != (i % 2) else "R" for i, b in enumerate(bits))


if kind in ("same", "diff", "few", "alt"):
    n = 2 * rng.randint(1, 5)
    a = [rng.randint(0, 1) for _ in range(n)]
    if kind == "same":
        b = a[:]
        rng.shuffle(b)
    elif kind == "diff":
        b = [rng.randint(0, 1) for _ in range(n)]
    elif kind == "few":
        a = [0] * n
        a[rng.randrange(n)] = 1
        a[rng.randrange(n)] = 1
        b = a[:]
        rng.shuffle(b)
    else:
        a = [1] * n
        b = a[:] if rng.random() < 0.5 else [0] * n
else:
    n = 200000
    half = n // 2
    a = [1] * half + [0] * half
    if kind == "opposite":
        b = [0] * half + [1] * half
    elif kind == "wrap":
        a = [1] * 10 + [0] * (n - 10)
        b = [0] * (n - 10) + [1] * 10
    elif kind == "quarter":
        q = n // 4
        b = [0] * q + [1] * half + [0] * q
    elif kind == "comb":
        b = [1, 0] * half
    elif kind == "miss":
        b = a[:]
        b[-1] = 1
    elif kind == "block":
        a = [1] * 1000 + [0] * (n - 1000)
        b = [0] * half + [1] * 1000 + [0] * (half - 1000)
    else:
        b = a[:]
        rng.shuffle(a)
        rng.shuffle(b)
print(n)
print(word(a))
print(word(b))
