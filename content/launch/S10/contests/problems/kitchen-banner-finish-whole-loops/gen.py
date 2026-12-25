import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def classes(n, p, q, letters):
    up = list(range(n))
    def find(a):
        while up[a] != a:
            up[a] = up[up[a]]
            a = up[a]
        return a
    for d in (p, q):
        for i in range(n - d):
            a, b = find(i), find(i + d)
            if a != b:
                up[a] = b
    pick = {}
    out = []
    for i in range(n):
        r = find(i)
        if r not in pick:
            pick[r] = rng.choice(letters)
        out.append(pick[r])
    return "".join(out)
def loop(block, length):
    return (block * (length // len(block) + 1))[:length]
def word(k, letters="ab"):
    return "".join(rng.choice(letters) for _ in range(k))
if kind == "random":
    s = word(n)
elif kind == "same":
    s = "a" * n
elif kind == "loop":
    s = loop(word(rng.randint(1, max(1, n // 2))), n)
elif kind == "broken":
    t = list(loop(word(rng.randint(1, max(1, n // 3))), n))
    i = rng.randrange(n)
    t[i] = "c" if t[i] != "c" else "a"
    s = "".join(t)
elif kind == "two":
    g = n // 2
    p = max(1, rng.randint(n // 3 + 1, max(n // 3 + 1, g)))
    q = max(p, min(n, n - p + 2))
    s = classes(n, p, q, "abcdefg")
elif kind == "twoeven":
    p = (n - 1) // 2
    q = n - p + 2
    s = classes(n, p, q, "abcdefg")
elif kind == "lastdiff":
    s = "a" * (n - 1) + "b"
elif kind == "firstdiff":
    s = "b" + "a" * (n - 1)
elif kind == "middle":
    s = "a" * (n // 2) + "b" + "a" * (n - n // 2 - 1)
elif kind == "fib":
    a, b = "a", "ab"
    while len(b) < n:
        a, b = b, b + a
    s = b[:n]
elif kind == "nested":
    t = "a"
    for ch in "bcdefghijklmnopqrstuvwxyz":
        if len(t) >= n:
            break
        t = t + ch + t
    s = loop(t, n)
else:
    s = word(n, "abcdefghijklmnopqrstuvwxyz")
print(s)
