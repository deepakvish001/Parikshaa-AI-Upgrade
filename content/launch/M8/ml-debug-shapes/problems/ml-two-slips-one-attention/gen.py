import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, dim, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for k in range(t):
    if kind == "full":
        T, D, H = n, dim, 4
    else:
        T = rng.randint(1 if k % 4 == 0 else 2, n)
        D = rng.randint(2, dim)
        H = rng.choice([h for h in range(1, D + 1) if D % h == 0])
        if kind == "many":
            H = max(h for h in range(1, D + 1) if D % h == 0 and h < D or h == 1)
        if kind == "each":
            H = D
        if kind == "one" and k % 2 == 0:
            H = 1
    big = {"sharp": 6.0, "full": 0.4}.get(kind, 1.5)
    out.append("%d %d %d" % (T, D, H))
    for _ in range(T):
        out.append(" ".join("%.2f" % rng.uniform(-big, big) for _ in range(D)))
    for m in range(4):
        for i in range(D):
            if kind == "plain":
                out.append(" ".join("1" if i == j else "0" for j in range(D)))
            else:
                out.append(" ".join("%.2f" % rng.uniform(-big, big) for _ in range(D)))
print("\n".join(out))
