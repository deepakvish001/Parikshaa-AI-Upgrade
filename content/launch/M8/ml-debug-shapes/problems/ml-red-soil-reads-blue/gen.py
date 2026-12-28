import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, b, h, w, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for k in range(t):
    if kind == "full":
        p, r, c = b, h, w
    else:
        p, r, c = rng.randint(1, b), rng.randint(1, h), rng.randint(1, w)
    mean = [round(rng.uniform(0.05, 0.95), 3) for _ in range(3)]
    std = [round(rng.uniform(0.05, 0.6), 3) for _ in range(3)]
    if kind == "same" and k % 2 == 0:
        mean, std = [mean[0]] * 3, [std[0]] * 3
    if kind == "mean":
        std = [std[0]] * 3
    if kind == "std":
        mean = [mean[0]] * 3
    out += ["%d %d %d" % (p, r, c), " ".join("%.3f" % v for v in mean), " ".join("%.3f" % v for v in std)]
    for _ in range(p * r):
        row = []
        for _ in range(c):
            if kind == "soil":
                row += [rng.randint(0, 70), rng.randint(40, 110), rng.randint(150, 255)]
            elif kind == "grey":
                row += [rng.randint(0, 255)] * 3
            else:
                row += [rng.randint(0, 255) for _ in range(3)]
        out.append(" ".join(map(str, row)))
print("\n".join(out))
