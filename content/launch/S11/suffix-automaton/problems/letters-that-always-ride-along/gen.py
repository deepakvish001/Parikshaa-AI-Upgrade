import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n = A[1]
q = A[2]
kind = A[3]
if kind == "random":
    k = rng.choice([2, 3, 4])
    s = "".join(rng.choice("abcdefgh"[:k]) for _ in range(n))
elif kind == "wide":
    s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))
elif kind == "same":
    s = "m" * n
elif kind == "tail":
    s = "a" * (n - 1) + "b"
elif kind == "block":
    w = "".join(rng.choice("abcdefghij") for _ in range(rng.randint(3, max(3, min(n, 300)))))
    s = (w * (n // len(w) + 1))[:n]
elif kind == "marked":
    w = "".join(rng.choice("abcd") for _ in range(rng.randint(2, 8)))
    s = ""
    while len(s) < n:
        s += w + rng.choice("xy")
    s = s[:n]
elif kind == "long":
    w = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n // 2))
    s = ("q" + w + "r" + w)[:n]
    s += "a" * (n - len(s))
else:
    a, b = "a", "ab"
    while len(b) < n:
        a, b = b, b + a
    s = b[:n]
print(s)
print(q)
for _ in range(q):
    t = rng.randrange(5)
    if t == 0:
        l = r = rng.randint(1, n)
    elif t == 1:
        r = rng.randint(1, n)
        l = max(1, r - rng.randint(0, 3))
    elif t == 2:
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 20))
    elif t == 3:
        l = 1
        r = rng.randint(1, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    if kind in ("tail", "same"):
        l = rng.randint(1, max(1, n // 50))
        r = l + rng.randint(0, 2)
        r = min(r, n)
    print(l, r)
