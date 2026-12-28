import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    d = n if kind == "full" else rng.randint(1, n)
    whole = kind in ("mix", "bottom")
    if kind == "equal":
        a = [round(rng.uniform(0.5, 20), 2)] * d
    elif kind == "long":
        a = [round(rng.choice([rng.uniform(0.01, 0.1), rng.uniform(50, 100)]), 2) for _ in range(d)]
    else:
        a = [round(rng.uniform(0.2, 12), 2) for _ in range(d)]
    b = [rng.randint(-3, 3) if whole else round(rng.uniform(-100, 100), 2) for _ in range(d)]
    w = [rng.randint(-3, 3) if whole else round(rng.uniform(-100, 100), 2) for _ in range(d)]
    if kind in ("bottom", "full"):
        w = [y if rng.random() < 0.4 else x for x, y in zip(w, b)]
    c = [round(rng.uniform(0.1, 10) if rng.random() < 0.5 else rng.uniform(0.1, 1), 2) for _ in range(d)]
    if kind == "equal" and rng.random() < 0.3:
        c = [c[0]] * d
    while True:
        s = round(min(3, max(0.0001, rng.uniform(0.6, 2.4) / rng.choice(a))), 6)
        if all(abs(s * x - 1) >= 1e-5 for x in a):
            break
    k = rng.randint(1, 25) if t > 1 and kind != "huge" else rng.randint(10**8, 10**9)
    out.append("%d %.6f %d" % (d, s, k))
    for row in (a, b, w, c):
        out.append(" ".join("%g" % x for x in row))
print("\n".join(out))
