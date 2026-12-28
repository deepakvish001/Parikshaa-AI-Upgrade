import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]


def value(top, whole):
    if whole:
        return str(rng.randint(-top, top))
    return "%.2f" % rng.uniform(-top, top)


out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = 1000 if kind in ("full", "big") else rng.choice([2, 9, 30])
    rows = []
    for name in range(4):
        whole = kind == "whole" or (kind in ("mix", "zero") and rng.random() < 0.5)
        rows.append([value(top, whole) for _ in range(m)])
    if kind == "zero":
        rows[2] = [x if rng.random() < 0.6 else ("0" if "." not in x else "0.00") for x in rows[2]]
    if kind == "still":
        side = rng.choice([1, 3])
        rows[side] = ["0"] * m
    out.append(str(m))
    out += [" ".join(r) for r in rows]
print("\n".join(out))
