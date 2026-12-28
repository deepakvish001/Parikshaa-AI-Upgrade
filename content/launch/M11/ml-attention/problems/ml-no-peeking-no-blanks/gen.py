import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, b, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        B, T, d, m = b, n, 3, 2
    else:
        B, T, d, m = rng.randint(1, b), rng.randint(1, n), rng.randint(1, 4), rng.randint(1, 4)
    if kind == "same":
        lengths = [T] * B
    elif kind == "short":
        lengths = [rng.randint(1, max(1, T // 3)) for _ in range(B)]
    elif kind == "full":
        lengths = [T - rng.randint(0, T // 5) for _ in range(B)]
    else:
        lengths = [rng.randint(1, T) for _ in range(B)]
    out.append("%d %d %d %d" % (B, T, d, m))
    out.append(" ".join(map(str, lengths)))
    top = 60 if kind == "loud" else 1.5
    for part, cols in (("Q", d), ("K", d), ("V", m)):
        for length in lengths:
            for i in range(T):
                if i < T - length:
                    left = 9 if kind == "full" else rng.choice([2, 1000])
                    row = [rng.uniform(-left, left) for _ in range(cols)]
                elif part == "V":
                    row = [rng.uniform(-9, 9) for _ in range(cols)]
                else:
                    row = [rng.uniform(-top, top) for _ in range(cols)]
                out.append(" ".join("%.2f" % x for x in row))
print("\n".join(out))
