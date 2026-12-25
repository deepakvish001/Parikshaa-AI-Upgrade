import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, k = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind == "one":
    s = "a" * n
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "three":
    s = "".join(rng.choice("abc") for _ in range(n))
elif kind == "all":
    s = "".join(rng.choice(letters) for _ in range(n))
elif kind == "period":
    unit = "".join(rng.choice("abc") for _ in range(rng.randint(2, 5)))
    s = (unit * (n // len(unit) + 1))[:n]
elif kind == "dented":
    unit = "".join(rng.choice("abc") for _ in range(rng.randint(2, 7)))
    t = list((unit * (n // len(unit) + 1))[:n])
    t[rng.randrange(n)] = "z"
    s = "".join(t)
elif kind == "ends":
    unit = "".join(rng.choice("ab") for _ in range(3))
    t = list((unit * (n // 3 + 1))[:n])
    t[0 if rng.random() < 0.5 else n - 1] = "z"
    s = "".join(t)
elif kind == "fib":
    a, b = "a", "ab"
    while len(b) < n:
        a, b = b, b + a
    s = b[:n]
elif kind == "blocks":
    block = "".join(rng.choice("abcd") for _ in range(max(1, min(n, k // 2))))
    parts = []
    while sum(map(len, parts)) < n:
        parts.append(block + rng.choice("ab"))
    s = "".join(parts)[:n]
else:
    s = "a" * (n // 2) + "b" + "a" * (n - n // 2 - 1)
print(n, max(1, min(n, k)))
print(s)
