import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if n <= 5:
    p = rng.choice([2, 3, 5] if n <= 4 else [2, 3])
    if kind == "bigger":
        p = 7 if n <= 3 else 5
else:
    p = 999999937
    if kind == "tiny":
        p = 2
    elif kind == "small":
        p = 5
    elif kind == "mid":
        p = 998244353
print(n, q, p)
code = [rng.randrange(p) for _ in range(n + 1)]

def rule(a, b, lie=0.0, ident=False):
    r = 1 if ident else rng.randint(1, p - 1)
    s = (code[b] - r * code[a]) % p
    if rng.random() < lie:
        s = (s + rng.randint(1, p - 1)) % p
    print(1, a, b, r, s)

if kind in ("chain", "rchain", "pinlate"):
    m = min(n - 1, q // 2)
    for i in range(1, m + 1):
        if kind == "rchain":
            rule(i + 1, i)
        else:
            rule(i, i + 1)
    for i in range(q - m):
        if kind == "pinlate" and i == (q - m) // 3:
            rule(m + 1, m + 1)
        elif i % 200 == 199:
            rule(1, rng.randint(1, m + 1), 0.5)
        else:
            print(2, 1 if i % 4 < 3 else rng.randint(1, n))
else:
    lie = {"lies": 0.5, "pins": 0.3}.get(kind, 0.2)
    for i in range(q):
        a, b = rng.randint(1, n), rng.randint(1, n)
        if kind == "pins" and rng.random() < 0.4:
            b = a
        if rng.random() < (0.3 if kind == "asks" else 0.72):
            rule(a, b, lie, kind == "shift" and rng.random() < 0.8)
        else:
            print(2, a)
