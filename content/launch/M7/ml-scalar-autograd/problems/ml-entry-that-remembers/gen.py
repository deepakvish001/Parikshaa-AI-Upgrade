import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def number():
    if kind == "small":
        return "%d" % rng.randint(-3, 3)
    return "%.*f" % (rng.randint(0, 3), rng.uniform(-100, 100) if rng.random() < 0.3 else rng.uniform(-3, 3))


for _ in range(t):
    m = n if kind in ("chain", "full") else rng.randint(1, n)
    rows, val, size = [], [], []
    for k in range(m):
        done = False
        for _ in range(12):
            if k == 0 or (kind != "chain" and rng.random() < 0.25):
                break
            op = rng.choice(["add", "mul", "addn", "muln"])
            i = k - 1 if kind == "chain" or rng.random() < 0.5 else rng.randrange(k)
            if op.endswith("n"):
                s = number()
                b, long, last = float(s), len("%g" % float(s)), s
            else:
                j = i if kind == "twice" and rng.random() < 0.6 else rng.randrange(k)
                b, long, last = val[j], size[j], str(j)
            v = val[i] + b if op.startswith("add") else val[i] * b
            if abs(v) <= 1e6 and size[i] + long + 5 <= 5000:
                rows.append("%s %d %s" % (op, i, last))
                val.append(v)
                size.append(size[i] + long + 5)
                done = True
                break
        if not done:
            s = number()
            rows.append("leaf " + s)
            val.append(float(s))
            size.append(len("%g" % float(s)))
    out += [str(m)] + rows
print("\n".join(out))
