import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind == "one":
    k = 1
elif kind in ("two", "period", "aaab", "found"):
    k = 2
elif kind == "full":
    k = 26
else:
    k = 3
letters = "abcdefghijklmnopqrstuvwxyz"[:k]
if kind == "full" or kind == "any":
    c = [rng.randint(1, 1000) for _ in range(k)]
else:
    c = [rng.randint(1, 4) for _ in range(k)]
if kind == "period":
    unit = rng.choice(["ab", "aab", "aba", "abaab"])
    w = (unit * m)[:m]
    t = (unit * n)[:n]
    if n > 3:
        t = list(t)
        for _ in range(max(1, n // 7)):
            t[rng.randrange(n)] = rng.choice("ab")
        t = "".join(t)
elif kind == "one":
    w = "a" * m
    t = "a" * n
elif kind == "aaab":
    w = "a" * (m - 1) + "b"
    t = "a" * n
else:
    w = "".join(rng.choice(letters) for _ in range(m))
    t = "".join(rng.choice(letters) for _ in range(n))
    if kind == "found" and n >= m:
        at = rng.randint(0, n - m)
        t = t[:at] + w + t[at + m:]
print(k)
print(*c)
print(w)
print(t)
