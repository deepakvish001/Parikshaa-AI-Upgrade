import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n = A[1]
q = A[2]
kind = A[3]
if kind == "random":
    k = rng.choice([2, 3])
    s = "".join(rng.choice("abc"[:k]) for _ in range(n))
elif kind == "wide":
    s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))
elif kind == "same":
    s = "s" * n
elif kind == "head":
    s = "b" + "a" * (n - 1)
elif kind == "block":
    w = "".join(rng.choice("abcd") for _ in range(rng.randint(2, max(2, min(n, 200)))))
    s = (w * (n // len(w) + 1))[:n]
elif kind == "marked":
    w = "".join(rng.choice("ab") for _ in range(rng.randint(2, 6)))
    s = ""
    while len(s) < n:
        s += rng.choice("xyz") + w
    s = s[:n]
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
        r = rng.randint(max(1, n // 2), n)
        l = max(1, r - rng.randint(0, 2))
    elif t == 2:
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 30))
    elif t == 3:
        l = 1
        r = rng.randint(1, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    if kind == "wide":
        r = rng.randint(max(1, n // 2), n)
        l = max(1, r - rng.randint(5, 12))
    print(l, r)
