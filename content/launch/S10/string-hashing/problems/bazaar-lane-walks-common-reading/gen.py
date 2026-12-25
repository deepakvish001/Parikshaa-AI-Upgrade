import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind in ("path", "pathsame"):
    par = list(range(1, n))
elif kind == "comb":
    par = [max(1, i - 2) if i % 2 else max(1, i - 1) for i in range(2, n + 1)]
elif kind == "star":
    par = [1] * (n - 1)
elif kind == "bin":
    par = [i // 2 for i in range(2, n + 1)]
else:
    par = [rng.randint(max(1, i - rng.choice([1, 3, n])), i - 1) for i in range(2, n + 1)]
if kind in ("pathsame", "comb"):
    s = ["a"] * n
    if rng.random() < 0.5:
        s[rng.randrange(n)] = "b"
    s = "".join(s)
elif kind == "star":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "full":
    s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))
else:
    s = "".join(rng.choice("ab" if rng.random() < 0.3 else "a") for _ in range(n))
print(n, q)
print(s)
if n > 1:
    print(*par)
for _ in range(q):
    if kind in ("path", "pathsame", "comb") and rng.random() < 0.8:
        e = max(1, n // 20)
        a, c = rng.randint(1, e), rng.randint(1, e)
        b, d = rng.randint(n - e, n) or 1, rng.randint(n - e, n) or 1
        if rng.random() < 0.5:
            a, b, c, d = b, a, d, c
    else:
        a, b, c, d = (rng.randint(1, n) for _ in range(4))
        if rng.random() < 0.3:
            c = a
    print(a, b, c, d)
