import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    a, b, w = (n, m, d) if kind == "full" else (rng.randint(1, n), rng.randint(1, m), rng.randint(1, d))
    top = 99 if kind in ("full", "real") else rng.choice([3, 6, 12])
    if kind == "border":
        w = max(2, min(w, 3)) if d > 1 else 1
        r = rng.choice([5, 10])
        top = 14
    elif kind == "full":
        r = rng.choice([45, 60, 70])
    else:
        r = rng.randint(0, top if kind == "mix" else 60)
    out.append("%d %d %d %d" % (a, b, w, r))
    old = [[rng.randint(0, top) for _ in range(w)] for _ in range(a)]
    out += [" ".join(map(str, row + [rng.randint(0, 100)])) for row in old]
    for _ in range(b):
        q = [rng.randint(0, top) for _ in range(w)]
        if kind == "border" and w > 1 and rng.random() < 0.7:
            q = list(rng.choice(old))
            s = r // 5
            q[0] += 3 * s
            q[1] += 4 * s
        out.append(" ".join(map(str, q)))
print("\n".join(out))
