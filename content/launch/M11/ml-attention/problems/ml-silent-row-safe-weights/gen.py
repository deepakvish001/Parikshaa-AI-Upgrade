import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, big, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        n, m = big, 60000 // big // t
    else:
        n, m = rng.randint(1, big), rng.randint(1, big + 2)
    rows, marks = [], []
    for i in range(n):
        base = 0.0
        if kind in ("loud", "full"):
            base = rng.choice([-5000.0, -800.0, 0.0, 700.0, 712.0, 9000.0])
        if kind == "huge":
            base = rng.choice([1e300, -1e300, 1e12, -1e12, 5e15, -3e200])
        share = rng.choice([0.0, 0.3, 0.7, 1.0]) if kind != "whole" else 1.0
        row, mark = [], []
        for _ in range(m):
            k = 1 if rng.random() < share else 0
            x = "%.4f" % (base + rng.uniform(-4, 4)) if abs(base) < 1e9 else "%.6g" % (base * rng.choice([1, 1, 0.5]))
            if not k and rng.random() < 0.6 and kind != "calm":
                x = rng.choice(["nan", "inf", "-inf", "1e300", "%.4f" % (base + 2000)])
            row.append(x)
            mark.append(str(k))
        rows.append(" ".join(row))
        marks.append(" ".join(mark))
    out += ["%d %d" % (n, m)] + rows + marks
print("\n".join(out))
