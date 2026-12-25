import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind == "random":
    s = [rng.choice("ab") for _ in range(n)]
    period = rng.randint(1, 4)
elif kind == "many":
    s = [rng.choice(letters) for _ in range(n)]
    period = rng.randint(1, 5)
else:
    period = 1 if kind == "flat" else rng.randint(2, 5) if kind in ("noisy", "one") else max(1, n // rng.randint(3, 6))
    block = [rng.choice("ab" if kind != "long" else letters) for _ in range(period)]
    s = [block[i % period] for i in range(n)]
    flips = {"flat": 3, "noisy": max(1, n // 6), "one": 1, "long": 2, "clean": 0}[kind]
    for _ in range(flips):
        s[rng.randrange(n)] = rng.choice("abc")
print(n, q)
print("".join(s))
for _ in range(q):
    if kind == "clean":
        l, r = rng.randint(1, max(1, n // 50)), rng.randint(n - n // 50, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
        if rng.random() < 0.3:
            l, r = 1, n
    r = max(l, r)
    if rng.random() < 0.7:
        p = period * rng.choice((1, 1, 1, 2, 3))
    else:
        p = rng.randint(1, n)
    print(l, r, min(n, max(1, p)))
