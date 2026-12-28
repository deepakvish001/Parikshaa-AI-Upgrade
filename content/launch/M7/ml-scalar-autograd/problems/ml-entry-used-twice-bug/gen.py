import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def number():
    if kind == "small":
        return "%d" % rng.randint(-3, 3)
    return "%.*f" % (rng.randint(1, 3), rng.uniform(-1.5, 1.5))


for _ in range(t):
    m = n if kind in ("full", "chain", "middle") else rng.randint(1, n)
    rows, val, reach = [], [], []
    for k in range(m):
        got = None
        for _ in range(15):
            if k == 0 or (kind != "chain" and rng.random() < 0.2):
                break
            op = rng.choice(["add", "mul", "tanh"])
            i = k - 1 if kind == "chain" or rng.random() < 0.7 else rng.randrange(k)
            j = rng.randrange(max(0, k - 6), k)
            if kind == "middle" and rng.random() < 0.5:
                j = i
            if kind == "tree":
                op, i, j = rng.choice(["add", "mul"]), k - 1, k - 1
            if kind == "chain" and j != k - 1 and rng.random() < 0.8:
                op = "tanh"
            if op == "tanh":
                v = math.tanh(val[i])
                got = ("tanh %d" % i, v, 1 + (1 - v * v) * reach[i])
            elif op == "add":
                got = ("add %d %d" % (i, j), val[i] + val[j], 1 + reach[i] + reach[j])
            else:
                got = ("mul %d %d" % (i, j), val[i] * val[j], 1 + abs(val[j]) * reach[i] + abs(val[i]) * reach[j])
            if abs(got[1]) <= 1e6 and got[2] <= 1e6:
                break
            got = None
        if got is None:
            s = number()
            got = ("leaf " + s, float(s), 1.0)
        rows.append(got[0])
        val.append(got[1])
        reach.append(got[2])
    out += [str(m)] + rows
print("\n".join(out))
