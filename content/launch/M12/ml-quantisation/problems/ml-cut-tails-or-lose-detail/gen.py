import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, K, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for i in range(t):
    big = kind == "full"
    m = n if big else rng.randint(1, n)
    k = K if big else rng.randint(1, K)
    b = rng.randint(3, 6) if big else rng.randint(2, 8 if kind != "tail" else 4)
    how = rng.choice(["bell", "tail", "flat", "few"]) if kind == "mix" else kind
    x = []
    for _ in range(m):
        if how == "flat":
            v = rng.uniform(-300, 300)
        elif how == "few":
            v = rng.choice([-2, -1, 0, 1, 2, 3]) * 10
        elif how == "low":
            v = -abs(rng.gauss(0, 60))
        else:
            v = rng.gauss(0, 30)
            if how != "bell" and rng.random() < 0.03:
                v *= rng.uniform(3, 8)
        x.append(max(-1000, min(1000, v)))
    out += ["%d %d %d" % (m, b, k), " ".join("%.2f" % v for v in x)]
print("\n".join(out))
