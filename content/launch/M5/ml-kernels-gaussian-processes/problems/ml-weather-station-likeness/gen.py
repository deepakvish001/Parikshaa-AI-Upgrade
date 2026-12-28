import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, kind, top = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for case in range(t):
    full = kind.startswith("full")
    a, b, w = (n, m, d) if full else (rng.randint(1, n), rng.randint(1, m), rng.randint(1, d))
    rule = "rbf" if "rbf" in kind else "poly" if "poly" in kind else rng.choice(["rbf", "poly"])
    if rule == "rbf":
        gamma, c, p = min(1.0, max(0.0001, round(rng.uniform(0.2, 2) / (top * top / 4 + 1), 4))), 0, 1
        if kind == "same-rbf":
            gamma = 1.0
    else:
        gamma, c, p = round(rng.uniform(0.01, 1), 4), round(rng.uniform(0, 10), 2), rng.randint(1, 4)
    out.append("%d %d %d %s %.4f %.2f %d" % (a, b, w, rule, gamma, c, p))
    rows = [["%.2f" % rng.uniform(-top, top) for _ in range(w)] for _ in range(a + b)]
    if kind == "same-rbf" or not full:
        for j in range(a, a + b):
            if rng.random() < 0.4:
                rows[j] = rows[rng.randrange(a)]
    out += [" ".join(r) for r in rows]
print("\n".join(out))
