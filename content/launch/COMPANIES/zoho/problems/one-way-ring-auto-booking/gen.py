import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = A[2]
if kind in ("tiny", "ties", "errors"):
    s = rng.randint(2, 8)
    k = rng.randint(1, 4)
    w = rng.randint(0, 2 * s) if kind != "ties" else 2 * s
    step = 3
elif kind == "crowd":
    s, k, w, step = 20, 100, 10, 1
elif kind == "far":
    s, k, w, step = 10**6, 100, 10**6, 50000
else:
    s, k, w, step = 1000, 100, 1000, 100
if kind == "big":
    s, k, w, step = 10**6, 100, 10**6, 100000
if kind == "rich":
    # back-to-back rides of almost a full lap over the last link: the money passes 32 bits
    k = A[3]
    print(10**6, k, 10**6, q)
    print(*[10**6] * k)
    t, made = 0, 0
    for i in range(q):
        if i == q - 1:
            print("BOOK", t, 10**6, 999999)
        elif i % 100 == 99 or i >= q - 1 - k:
            print("EARN", i % k + 1)
        else:
            a = 10**6 if made % 2 == 0 else 999999
            print("BOOK", t, a, a - 1)
            made += 1
            t += 10**6 + 1
    sys.exit()
print(s, k, w, q)
if kind == "ties":
    print(*[1] * k)
else:
    print(*[rng.randint(1, s) for _ in range(k)])
t = 0
for i in range(q):
    if kind in ("far", "big"):
        t = 10**9 - q + i if i else 0
        if i > q // 2 and kind == "far":
            t = 10**9
    else:
        t += rng.choice([0, 0, 1, rng.randint(0, step)])
    r = rng.random()
    bad = 0.3 if kind == "errors" else 0.04
    if r < 0.65:
        a, b = rng.randint(1, s), rng.randint(1, s)
        if kind == "far" or kind == "big":
            if rng.random() < 0.7:
                b = (a - 2) % s + 1
        if rng.random() < bad:
            a = rng.choice([0, s + 1, a])
            b = rng.choice([b, a, s + 1])
        print("BOOK", t, a, b)
    elif r < 0.85:
        a = rng.randint(1, k)
        if rng.random() < bad:
            a = rng.choice([0, k + 1])
        print("WHERE", t, a)
    else:
        a = rng.randint(1, k)
        if rng.random() < bad:
            a = rng.choice([0, k + 1])
        print("EARN", a)
