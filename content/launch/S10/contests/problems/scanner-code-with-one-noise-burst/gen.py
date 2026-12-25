import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind == "allsame":
    t, p, G = "a" * n, "a" * m, rng.choice([1, 2, n])
elif kind == "bigsame":
    t, p, G = "a" * n, "a" * m, n
elif kind == "halfwindow":
    t, p, G = "a" * n, "a" * m, n // 2
elif kind == "two":
    t = "".join(rng.choice("ab") for _ in range(n))
    p = "".join(rng.choice("ab") for _ in range(m))
    G = rng.randint(1, max(1, n // 2))
elif kind == "planted":
    p = "".join(rng.choice("ab") for _ in range(m))
    t = ""
    while len(t) < n:
        k = rng.randint(1, m - 1)
        noise = "".join(rng.choice("abc") for _ in range(rng.randint(0, 3)))
        t += p[:k] + noise + p[k:]
    t = t[:n]
    G = rng.randint(1, 4)
elif kind == "period":
    t = ("aab" * n)[:n]
    p = ("aab" * m)[:m]
    G = rng.choice([1, 2, 3, n])
elif kind == "ends":
    p = "a" * (m // 2) + "b" * (m - m // 2)
    half = "a" * (m // 2)
    t = (half * n)[: n // 2] + "b" * (n - n // 2)
    G = n
elif kind == "nomatch":
    t = "a" * n
    p = "a" * (m - 1) + "b"
    G = n
else:
    t = "".join(rng.choice("abc") for _ in range(n))
    p = "".join(rng.choice("abc") for _ in range(m))
    G = rng.randint(1, n)
print(t)
print(p)
print(G)
