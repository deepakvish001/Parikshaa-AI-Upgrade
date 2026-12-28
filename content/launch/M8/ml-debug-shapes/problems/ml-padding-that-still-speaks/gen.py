import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, b, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for k in range(t):
    if kind == "full":
        B, T, D = b, n, 3
    elif kind == "square":
        B = T = rng.randint(2, n)
        D = rng.randint(1, 3)
    else:
        B, T, D = rng.randint(1, b), rng.randint(1, n), rng.randint(1, 5)
    lengths = [rng.randint(1, T) for _ in range(B)]
    if kind == "nopad" and k % 2 == 0:
        lengths = [T] * B
    if kind == "one":
        lengths = [1] * B
    out += ["%d %d %d" % (B, T, D), " ".join(map(str, lengths))]
    big = 1000 if kind == "wild" else 2
    for m in lengths:
        for _ in range(T):
            out.append(" ".join("%.2f" % (0 if kind == "flat" else rng.uniform(-big, big)) for _ in range(T)))
        for j in range(T):
            pad = 900 if j >= m and kind != "nopad" else 0
            out.append(" ".join("%.2f" % (pad + rng.uniform(-90, 90)) for _ in range(D)))
print("\n".join(out))
