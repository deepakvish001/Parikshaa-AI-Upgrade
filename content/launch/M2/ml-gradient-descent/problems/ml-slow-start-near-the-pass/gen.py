import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def fine(h, w, s, R):
    if any(abs(s * a - 2) < 1e-5 or (a != 0 and abs(s * a) < 1.01e-12) for a in h):
        return False
    if any(abs(abs(v) - R) < 1e-6 * R for v in w):
        return False
    real = []
    for a, v in zip(h, w):
        x = max(-s * a, s * a - 2)
        if x > 0 and v != 0 and abs(v) < R:
            real.append((math.log(R) - math.log(abs(v))) / math.log1p(x))
    if not real or any(abs(v) >= R for v in w):
        return True
    low = min(real)
    if small and low > 2500:
        return False
    if low < 1e6:
        return all(0.02 < k % 1 < 0.98 for k in real if k < low + 2)
    return all(k == low or k > low * 1.001 for k in real)


small = kind in ("mix", "bounce", "never", "twins")
for _ in range(t):
    while True:
        d = n if kind == "full" else rng.randint(1, n)
        s = float("%.3g" % (rng.uniform(0.05, 1) if small else 10 ** rng.uniform(-6, 0)))
        R = float("%.3g" % 10 ** rng.uniform(-1, 2 if small else 6))
        h, w = [], []
        for _ in range(d):
            a = rng.choice([-1, 1, 1]) * rng.uniform(0.1, 3)
            if kind == "bounce":
                a = rng.choice([rng.uniform(1.2, 6) / s, -rng.uniform(0.05, 0.3) / s, 1])
            if kind == "never":
                a = rng.choice([0, abs(a) if s * abs(a) < 2 else 0.5, abs(a) if s * abs(a) < 2 else 1])
            if kind in ("tiny", "full"):
                a = rng.choice([1, -1, -1]) * 10 ** rng.uniform(-11.9 if kind == "tiny" else -8, 0) / s
                if kind == "tiny" and rng.random() < 0.6:
                    a = -rng.uniform(1.1, 9) * 1e-12 / s
            h.append(float("%.4g" % min(100, max(-100, a))))
            v = rng.choice([-1, 1]) * R * 10 ** (-rng.uniform(0.1, 8) if small else -rng.uniform(1, 280))
            if rng.random() < (0.03 if small else 0.1):
                v = 0.0
            if small and rng.random() < 0.02:
                v = R * rng.uniform(1.1, 3)
            w.append(float("%.4g" % v))
        if kind == "twins":
            h, w = h + h[::-1], w + [-v for v in w[::-1]]
            d *= 2
        if kind == "never" and rng.random() < 0.4:
            i = rng.randrange(d)
            h[i], w[i] = -0.5, 0.0
        if fine(h, w, s, R):
            break
    out.append("%d %r %r" % (d, s, R))
    out += [" ".join("%.4g" % a for a in h), " ".join("%.4g" % v for v in w)]
print("\n".join(out))
