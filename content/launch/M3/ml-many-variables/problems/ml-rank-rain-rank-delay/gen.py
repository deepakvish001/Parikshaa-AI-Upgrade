import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "fullties") else rng.randint(2, n)
    push = rng.uniform(-1.5, 1.5)
    rain, delay = [], []
    for _ in range(m):
        g = rng.gauss(0, 1)
        h = push * g + rng.gauss(0, 1)
        if kind in ("ties", "fullties"):
            rain.append(max(0, round(2 + g)) * 2.5)
            delay.append(round(h * 2) * 5)
        elif kind == "dry":
            rain.append(0 if rng.random() < 0.7 else round(abs(g) * 20, 1))
            delay.append(max(0, round(h * 4)))
        elif kind == "flat":
            rain.append(12.5)
            delay.append(round(h))
        else:
            rain.append(round(min(10000, math.exp(g * 1.5 + 2)), 2))
            delay.append(round(max(-10000, min(10000, math.sinh(2 * h) * 5)), 2))
    if kind == "flat" and rng.random() < 0.5:
        rain, delay = [abs(v) for v in delay], rain
    out += [str(m), " ".join("%g" % v if v < 100 else "%.2f" % v for v in rain), " ".join("%.2f" % v for v in delay)]
print("\n".join(out))
