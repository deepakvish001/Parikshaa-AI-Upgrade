import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def sacks(style):
    if style == "tail":
        return int(min(10 ** 9, 5 * rng.paretovariate(0.6)))
    if style == "back":
        return rng.choice([-1, 1]) * int(min(10 ** 9, 3 * rng.paretovariate(0.7)))
    if style == "few":
        return rng.choice([-3, 0, 1, 7])
    if style == "ends":
        return rng.choice([-10 ** 9, 10 ** 9, 0, 10 ** 9 - 1])
    return rng.randint(-20, 60)


for _ in range(t):
    if kind == "full":
        a, b, c = n, m, d
    else:
        a, b, c = rng.randint(1, n), rng.randint(1, m), rng.randint(1, d)
    styles = [kind if kind not in ("full", "mix") else rng.choice(["tail", "back", "few", "ends", "plain"]) for _ in range(c)]
    flat = [rng.randint(-50, 50) if kind == "flat" and rng.random() < 0.7 else None for _ in range(c)]
    out.append("%d %d %d" % (a, b, c))
    for i in range(a + b):
        out.append(" ".join(str(flat[j] if flat[j] is not None and i < a else sacks(styles[j])) for j in range(c)))
print("\n".join(out))
