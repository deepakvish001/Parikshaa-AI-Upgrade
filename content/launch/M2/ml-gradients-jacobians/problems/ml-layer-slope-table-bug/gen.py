import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = m if kind == "full" else rng.randint(1, m)
    c = n if kind == "full" else rng.randint(1, n)
    if kind == "square":
        c = a
    if kind == "row":
        a = 1
    if kind == "column":
        c = 1
    top = 3 if kind != "full" else 3 / c ** 0.5
    def nums(k, hi):
        return " ".join("%.3f" % rng.uniform(-hi, hi) for _ in range(k))
    out.append("%d %d" % (a, c))
    out += [nums(c, top) for _ in range(a)]
    out += [nums(a, 1), nums(c, 1 if kind != "wide" else 3)]
print("\n".join(out))
