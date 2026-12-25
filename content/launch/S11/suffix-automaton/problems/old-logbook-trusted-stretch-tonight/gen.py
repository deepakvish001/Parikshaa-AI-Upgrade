import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, m, q = A[2], A[3], A[4]
abc = "abcdefghijklmnopqrstuvwxyz"
def rand(size, a):
    return "".join(rng.choice(abc[:a]) for _ in range(size))
def fib(size):
    x, y = "a", "ab"
    while len(y) < size:
        x, y = y, y + x
    return y[:size]
def thue(size):
    return "".join("ab"[bin(i).count("1") & 1] for i in range(size))
def pieces(size, src):
    out = ""
    while len(out) < size:
        a = rng.randrange(len(src))
        out += src[a:a + rng.randint(1, max(1, len(src) // 3))]
        if rng.random() < 0.3:
            out += rng.choice(abc[:4])
    return out[:size]
k = rng.randint(1, 3)
if kind == "same":
    s, t = "a" * n, "a" * m
    k = rng.randint(1, n)
elif kind == "fib":
    s = fib(n)
    t = pieces(m, s)
elif kind == "thue":
    s = thue(n)
    t = pieces(m, s)
    k = rng.randint(2, 6)
elif kind == "copy":
    s = rand(n, 3)
    t = pieces(m, s)
elif kind == "halves":
    half = rand(n // 2 + 1, 26)
    s = (half + half)[:n]
    t = (half * (m // len(half) + 1))[:m]
    k = 2
elif kind == "absent":
    s = rand(n, 2)
    t = "".join(rng.choice("abz") for _ in range(m))
    k = rng.choice([1, 2, n, 100000])
else:
    a = rng.choice([2, 3, 26])
    s, t = rand(n, a), rand(m, a)
print(s)
print(t)
print(k, q)
for j in range(q):
    if kind in ("fib", "halves", "same") and m > 1000 or j % 3 == 0:
        l = rng.randint(1, max(1, m // 10))
        r = rng.randint(m - max(0, m // 10), m)
        r = max(l, r)
    else:
        l = rng.randint(1, m)
        r = rng.randint(l, m)
    print(l, r)
