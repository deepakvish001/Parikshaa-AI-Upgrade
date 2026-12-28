import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        c = rng.choice([1, 4, 20])
        a = n // c
    else:
        a, c = rng.randint(1, n), rng.randint(1, 5)
    alpha = rng.choice([0.25, 0.1, 0.5, 0.75, 0.9])
    gamma = rng.choice([0, 0.5, 1, 2, 3.5, 5])
    easy = rng.choice([0.1, 0.05, 0.3, 0.5])
    rows, marks = [], []
    for _ in range(a):
        row, mk = [], []
        for _ in range(c):
            y = rng.choices([1, 0, -1], [2, 95, 3] if kind == "full" else [3, 5, 2])[0]
            if kind == "nocar" and y == 1:
                y = 0
            if kind == "cars":
                y = 1 if y != -1 else -1
            if kind == "huge":
                z = rng.choice([-1000, -745.5, -710, -60, -37.25, 0, 37.25, 60, 710, 745.5, 1000])
            else:
                z = rng.gauss(1 if y == 1 else -3, 2)
            row.append("%.3f" % z if kind != "full" else "%.2f" % z)
            mk.append(str(y))
        rows.append(" ".join(row))
        marks.append(" ".join(mk))
    out.append("%d %d %g %g %g" % (a, c, alpha, gamma, easy))
    out += rows + marks
print("\n".join(out))
