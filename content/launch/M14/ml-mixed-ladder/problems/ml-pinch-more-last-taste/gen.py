import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
from collections import deque
seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("wide", "chain")
    nn = n if full else rng.randint(1, n)
    mm = m if full else rng.randint(1, m)
    if kind == "tie":
        val = [float(rng.choice([-1, 0, 1, 2])) for _ in range(nn)]
    else:
        val = [round(rng.uniform(-2, 2), 2) for _ in range(nn)]
    first = list(val)
    big = [1.0] * nn
    todo = list(range(nn))
    rng.shuffle(todo)
    todo = deque(todo)
    steps = []
    top, far = (5000, 500000) if kind == "wide" else (50, 5000)
    for k in range(mm):
        now = nn + k
        op = rng.choices(["add", "mul", "max", "tanh"], [5, 3, 3, 1 if kind == "wide" and k < mm - nn else 0 if kind == "wide" else 3])[0]
        if kind == "wide":
            touch = mm - (nn - 1)
            a = todo.popleft()
            b = rng.randrange(nn) if k < touch else todo.popleft()
            if k >= touch + nn // 2:
                op = "add"
        elif kind == "chain" and k:
            a, b = now - 1, rng.choice([now - 1, rng.randrange(nn)])
        else:
            a = rng.randint(max(0, now - 4), now - 1) if rng.random() < 0.7 else rng.randrange(now)
            b = rng.randrange(now)
        if rng.random() < 0.5:
            a, b = b, a
        p, q = val[a], val[b]
        if op == "add" and (abs(p + q) > top or big[a] + big[b] > far):
            op = "tanh"
        if op == "mul" and (abs(p * q) > top or big[a] * abs(q) + big[b] * abs(p) > far):
            op = "tanh"
        if op == "max" and 0 < abs(p - q) < 1e-8:
            op = "tanh"
        if op == "tanh":
            if kind == "chain":
                a = max(a, b)
            b = a
            val.append(math.tanh(val[a]))
            big.append(big[a])
        elif op == "add":
            val.append(p + q)
            big.append(big[a] + big[b])
        elif op == "mul":
            val.append(p * q)
            big.append(big[a] * abs(q) + big[b] * abs(p))
        else:
            val.append(max(p, q))
            big.append(max(big[a], big[b]))
        steps.append("%s %d %d" % (op, a, b))
        if kind == "wide":
            todo.append(now)
    out += ["%d %d" % (nn, mm), " ".join("%.2f" % v for v in first)] + steps
print("\n".join(out))
