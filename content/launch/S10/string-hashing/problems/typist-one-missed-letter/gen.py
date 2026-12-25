import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "thue":
    block = "".join("ab"[bin(i).count("1") % 2] for i in range(1024))
    other = "".join("ba"[bin(i).count("1") % 2] for i in range(1024))
    s = block + "q" + block + other + other
    s += "a" * (n - len(s))
elif kind == "same":
    s = "a" * n
elif kind == "almost":
    t = ["a"] * n
    for _ in range(rng.randint(1, 3)):
        t[rng.randrange(n)] = "b"
    s = "".join(t)
elif kind == "period":
    w = "".join(rng.choice("abc") for _ in range(rng.randint(2, 4)))
    t = list((w * n)[:n])
    for _ in range(max(1, n // 40)):
        t[rng.randrange(n)] = rng.choice("abc")
    s = "".join(t)
elif kind == "copies":
    w = "".join(rng.choice("abcd") for _ in range(max(3, n // 8)))
    s = ""
    while len(s) < n:
        i = rng.randrange(len(w))
        s += w if rng.random() < 0.4 else w[:i] + w[i + 1:]
    s = s[:n]
else:
    s = "".join(rng.choice("ab") for _ in range(n))
print(n, q)
print(s)
step = max(3, n // 8)
for _ in range(q):
    if kind == "thue":
        a, b, m = rng.choice([(1, 2050, 2048), (1, 2050, 2048), (1, 1026, 2048), (2, 2051, 2040)])
    elif kind in ("same", "almost"):
        m = rng.randint(1, n - 1) if n < 100 else rng.randint(n // 3, n // 2)
        a = rng.randint(1, n - m)
        b = rng.randint(1, n - m + 1)
    else:
        m = rng.randint(1, max(1, min(n - 1, 2 * step)))
        a = rng.randint(1, n - m)
        b = rng.choice([a, min(a + 1, n - m + 1), rng.randint(1, n - m + 1)])
        if kind == "copies" and rng.random() < 0.6:
            m = min(step - 1, n - 1)
            a = rng.randint(1, n - m)
            b = max(1, min(n - m + 1, a + step * rng.randint(-2, 2) + rng.randint(-2, 2)))
    print(a, b, m)
