import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = rng.choice(["both", "pos", "neg", "far", "zero", "tiny"]) if kind == "mix" else kind
    top = rng.choice([30, 5000, 200000, 9999998])
    if k == "pos":
        v = [rng.randint(0, top) for _ in range(m)]
    elif k == "far":
        v = [top // 2 + rng.randint(0, top // 20) for _ in range(m)]
    elif k == "neg":
        v = [-rng.randint(0, top) for _ in range(m)]
    elif k == "zero":
        v = [0] * m
    elif k == "tiny":
        v = [rng.randint(-3, 9) for _ in range(m)]
    else:
        v = [rng.randint(-(top // 3), top) for _ in range(m)]
    # an odd width (in units of 0.0001) can not give an exact half
    if (max(0, max(v)) - min(0, min(v))) % 2 == 0 and any(v):
        if max(v) > 0:
            v[v.index(max(v))] += 1
            if (max(0, max(v)) - min(0, min(v))) % 2 == 0:
                v = [1]
        else:
            v[v.index(min(v))] -= 1
    out += [str(len(v)), " ".join("%.4f" % (a / 10000) for a in v)]
print("\n".join(out))
