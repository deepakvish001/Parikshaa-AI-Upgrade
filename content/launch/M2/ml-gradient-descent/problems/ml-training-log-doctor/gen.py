import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def fine(loss):
    first = loss[0]
    if abs(loss[-1] - first / 2) < 1e-6 * first:
        return False
    hi = lo = loss[-1]
    for v in reversed(loss):
        hi, lo = max(hi, v), min(lo, v)
        if abs(hi - lo - first / 100) < 1e-6 * first:
            return False
    return True


def draw(n, what):
    first = round(rng.uniform(1, 50), 3)
    if what == "small":
        return [float(rng.randint(1, 4)) for _ in range(n)]
    if what == "runaway":
        dip = rng.randint(0, n - 1)
        return [first * (1 + 0.02 * abs(i - dip) / n * 30) for i in range(n)][:n]
    if what == "bouncing":
        some = rng.uniform(0.4, 1)
        return [first * (1 - 0.3 * i / n + (0.2 * (-1) ** i if rng.random() < some else 0)) for i in range(n)]
    rest = rng.uniform(0.6, 0.95) if what == "stuck" else rng.uniform(0.02, 0.45)
    knee = rng.randint(1, max(1, n // 2))
    loss = [first * (rest + (1 - rest) * (1 - i / knee)) if i < knee else first * rest for i in range(n)]
    if rng.random() < 0.7:
        loss = loss[:knee] + [v + first * rng.uniform(0, 0.004) if rng.random() < 0.6 else v for v in loss[knee:]]
    return loss


for _ in range(t):
    n = m if kind == "full" else rng.randint(3, m)
    while True:
        what = kind if kind not in ("mix", "full", "broken") else rng.choice(["small", "runaway", "bouncing", "stuck", "healthy"] if kind == "mix" else ["stuck", "healthy", "runaway"])
        loss = [round(v, 6) for v in draw(n, what)]
        if fine(loss):
            break
    row = ["%.6f" % v for v in loss]
    if kind == "broken":
        for _ in range(rng.randint(1, 3)):
            row[rng.randint(1, n - 1)] = rng.choice(["nan", "inf"])
    window = rng.randint(2, max(2, n // 3)) if kind != "full" else n // 10
    out += ["%d %d" % (n, window), " ".join(row)]
print("\n".join(out))
