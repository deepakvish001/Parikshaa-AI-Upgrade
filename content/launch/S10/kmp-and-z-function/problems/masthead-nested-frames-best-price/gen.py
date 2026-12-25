import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, price = A[1], A[2], A[3]
if kind == "same":
    s = "a" * n
elif kind == "nested":
    s = "a"
    for c in "bcdefghijklmnopqrstuvwxyz":
        if len(s) >= n:
            break
        s = s + c + s
    s = (s * (n // len(s) + 1))[:n]
elif kind == "period":
    u = "".join(rng.choice("ab") for _ in range(rng.randint(2, 4)))
    s = (u * n)[:n]
elif kind == "runs":
    s = (("a" * 40 + "b") * (n // 41 + 1))[:n]
else:
    s = "".join(rng.choice("abc"[:{"two": 2, "three": 3}[kind]]) for _ in range(n))
if price == "small":
    v = [rng.randint(-5, 5) for _ in range(n)]
elif price == "mixed":
    v = [rng.randint(-10**9, 10**9) for _ in range(n)]
elif price == "big":
    v = [rng.randint(9 * 10**8, 10**9) for _ in range(n)]
elif price == "debt":
    v = [-rng.randint(9 * 10**8, 10**9) for _ in range(n)]
else:
    v = [rng.randint(1, 9) for _ in range(n)]
print(s)
print(*v)
