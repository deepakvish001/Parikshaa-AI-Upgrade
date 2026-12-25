import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, k, kind = A[1], A[2], A[3], A[4]
abc = "abcdefghijklmnopqrstuvwxyz"
print(t)
for _ in range(t):
    m = n if n > 12 or kind in ("nest", "same") else rng.randint(1, n)
    q = k if n > 12 else rng.randint(1, k)
    L = abc[:q]
    if kind == "nest":
        # a way out and the same way back, with a tail
        h = rng.randint(m // 3, (m + 1) // 2)
        w = [rng.choice(L) for _ in range(h)]
        s = (w + w[-2::-1] + [rng.choice(L) for _ in range(m)])[:m]
    elif kind == "same":
        s = [L[0]] * m
    elif kind == "cycle":
        # no side trip at all for q >= 3
        s = [L[i % q] for i in range(m)]
    elif kind == "two":
        s = [L[i % 2 % q] for i in range(m)]
    elif kind == "stay":
        s = []
        while len(s) < m:
            s += [rng.choice(L)] * rng.randint(1, 4)
        s = s[:m]
    elif kind == "deep":
        # few side trips far inside each other
        s = [L[i % q] for i in range(m)]
        d = min(m // 3, 200)
        c = m // 2
        for i in range(d):
            if c + i + 1 < m:
                s[c + i + 1] = s[c - i - 1]
    else:
        s = [rng.choice(L) for _ in range(m)]
    print(q, "".join(s))
