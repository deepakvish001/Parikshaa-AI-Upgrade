import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, b, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "uneven") else rng.randint(2, n)
    c = b if kind in ("full", "uneven") else rng.randint(1, b)
    k = rng.randint(1, m - 1)
    if kind == "uneven":
        k = max(1, m * 3 // 10)
    if kind == "one":
        k = rng.choice([1, m - 1])
    top = {"tie": 3, "one": 9, "uneven": 4}.get(kind, 60)
    row = [rng.randint(0, top) for _ in range(m)]
    real = [1] * k + [0] * (m - k)
    rng.shuffle(real)
    if kind == "effect" or kind == "full":
        row = [x + (0 if d else rng.randint(0, 12)) for x, d in zip(row, real)]
    out += ["%d %d" % (m, c), " ".join(map(str, row)), "".join(map(str, real))]
    draw = real[:]
    for _ in range(c):
        rng.shuffle(draw)
        out.append("".join(map(str, draw)))
print("\n".join(out))
