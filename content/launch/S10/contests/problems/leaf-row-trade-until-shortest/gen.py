import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)


def alt(n):
    a = rng.choice("MN")
    b = "N" if a == "M" else "M"
    return [a if i % 2 == 0 else b for i in range(n)]


def val(s):
    return sum(1 if c == "M" else 2 for c in s) % 3


for case in range(t):
    n = hi if kind in ("alt", "onepair", "same", "zero", "big", "runs") and t == 1 else rng.randint(1, hi)
    if kind == "alt":
        s = alt(n)
    elif kind == "onepair":
        s = alt(n)
        if n > 1:
            i = rng.choice([1, n - 1, rng.randint(1, n - 1)])
            for j in range(i, n):
                s[j] = "N" if s[j] == "M" else "M"
    elif kind == "same":
        s = [rng.choice("MN")] * n
    elif kind == "zero":
        s = [rng.choice("MN") for _ in range(n)]
        for i in range(n):
            if val(s) == 0:
                break
            s[i] = "N" if s[i] == "M" else "M"
    elif kind == "runs":
        s = []
        while len(s) < n:
            s += ["M" if not s or s[-1] == "N" else "N"] * rng.randint(1, 4)
        s = s[:n]
    else:
        s = [rng.choice("MN") for _ in range(n)]
    print("".join(s))
