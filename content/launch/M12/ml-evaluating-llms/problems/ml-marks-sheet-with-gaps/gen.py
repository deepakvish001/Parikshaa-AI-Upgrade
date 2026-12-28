import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, c, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    k = c if kind == "full" else rng.randint(1, c)
    top = rng.choice([1, 2, 3, 5, 10])
    need = rng.randint(0, top)
    if kind == "full":
        need = min(need, 1)
    gap = {"holes": 0.6, "whole": 0}.get(kind, 0.15)
    flat = [rng.randint(0, top) if kind == "flat" and rng.random() < 0.6 else None for _ in range(k)]
    out += ["%d %d %d %d" % (a, k, top, need), " ".join(str(rng.randint(1, rng.choice([5, 100]))) for _ in range(k))]
    out.append(" ".join("1" if rng.random() < 0.25 else "0" for _ in range(k)))
    truth = [[rng.randint(0, top) if rng.random() < 0.6 else top for _ in range(k)] for _ in range(a)]
    close = rng.random()
    for _ in range(2):
        for i in range(a):
            row = []
            for j in range(k):
                v = truth[i][j] if rng.random() < close else rng.randint(0, top)
                if flat[j] is not None and rng.random() < 0.95:
                    v = flat[j]
                row.append(-1 if rng.random() < gap else v)
            out.append(" ".join(map(str, row)))
print("\n".join(out))
