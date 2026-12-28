import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, k, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def show(v):
    return ("%.2f" % v).rstrip("0").rstrip(".") if v else "0"


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "long")
    a = q if full else rng.randint(1, q)
    b = k if full else rng.randint(1, k)
    c = m if full else rng.randint(1, m)
    out.append("%d %d %d" % (a, b, c))
    rows, right = [], []
    for _ in range(a):
        lens = [rng.randint(0 if rng.random() < 0.3 else 1, c) for _ in range(b)]
        if kind == "long":
            lens = [rng.choice([1, 2, c - 1, c]) for _ in range(b)]
        if max(lens) == 0:
            lens[rng.randrange(b)] = 1
        alive = [i for i in range(b) if lens[i]]
        right.append(rng.choice(alive))
        for i, n in enumerate(lens):
            low = 2 if kind == "tie" else 6 if i == right[-1] else 12
            real = [-0.25 * rng.randint(0, low) for _ in range(n)]
            if kind == "tie":
                real = [-0.5 * rng.randint(1, 2)] * n
            junk = [0.25 * rng.randint(-40, 40 if kind != "low" else -1) for _ in range(c - n)]
            rows.append("%d " % n + " ".join(show(v) for v in real + junk))
    out += [" ".join(map(str, right))] + rows
print("\n".join(out))
