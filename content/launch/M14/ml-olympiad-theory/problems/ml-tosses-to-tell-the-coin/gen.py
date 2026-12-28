import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, kind = A[0], A[1], A[2]


def error(n, p, q, s):
    if n == 0:
        return min(s, 1 - s)
    lo = max(0, int(n * p - 11 * math.sqrt(n * p * (1 - p))) - 60)
    hi = min(n, int(n * q + 11 * math.sqrt(n * q * (1 - q))) + 60)
    rows = []
    for c in (p, q):
        top = min(n, int((n + 1) * c))
        odds = c / (1 - c)
        row = {top: 1.0}
        v = 1.0
        for j in range(top, hi):
            v *= (n - j) / (j + 1) * odds
            row[j + 1] = v
        v = 1.0
        for j in range(top, lo, -1):
            v *= j / ((n - j + 1) * odds)
            row[j - 1] = v
        total = math.fsum(row.values())
        rows.append((row, total))
    (a, u), (b, v) = rows
    return math.fsum(min((1 - s) * a[j] / u, s * b[j] / v) for j in range(lo, hi + 1))


def answer(p, q, s, delta, cap):
    if error(0, p, q, s) <= delta:
        return 0
    bad, n = 0, 1
    while error(n, p, q, s) > delta:
        bad, n = n, 2 * n
        if n > cap:
            return None
    while n - bad > 1:
        m = (bad + n) // 2
        if error(m, p, q, s) > delta:
            bad = m
        else:
            n = m
    return n


out = [str(t)]
while len(out) <= t:
    if kind == "small":
        p, q = sorted(rng.sample(range(5, 96), 2))
        if q - p < 15:
            continue
        p, q, cap = p / 100, q / 100, 90
        s = rng.choice([0.5, 0.5, 0.2, 0.7, rng.randint(1, 99) / 100])
        delta = rng.choice([0.4, 0.3, 0.2, 0.1, 0.05, 0.02])
    elif kind == "mirror":
        d = rng.randint(8, 45)
        p, q, s, cap = (50 - d) / 100, (50 + d) / 100, 0.5, 90
        delta = rng.choice([0.33, 0.21, 0.11, 0.04])
    elif kind == "bag":
        p, q = sorted(rng.sample(range(5, 96), 2))
        if q - p < 20:
            continue
        p, q, cap = p / 100, q / 100, 90
        s = rng.choice([0.01, 0.03, 0.1, 0.9, 0.97])
        delta = min(s, 1 - s) * rng.choice([1.2, 0.9, 0.5, 0.2])
    elif kind == "rare":
        p = rng.randint(10, 60) / 10000
        q = p * rng.choice([2, 3, 5])
        s, cap = rng.choice([0.5, 0.3, 0.05]), 50000
        delta = rng.choice([0.04, 0.01, 0.001])
    elif kind == "near":
        p = rng.randint(1000, 8500) / 10000
        q = p + rng.randint(200, 900) / 10000
        s, cap = rng.choice([0.5, 0.35, 0.9]), 50000
        delta = 10 ** rng.uniform(-5, -1.5)
    else:
        p = rng.randint(3000, 6500) / 10000
        q = p + rng.randint(40, 70) / 10000
        s, cap = rng.choice([0.5, 0.35, 0.8]), 1000000
        delta = 10 ** rng.uniform(-5, -3)
    text = ["%.4f" % p, "%.4f" % q, "%.2f" % s, "%.4g" % delta if delta >= 0.0001 else "%.9f" % delta]
    p, q, s, delta = (float(v) for v in text)
    if not 0 < delta < 0.5:
        continue
    n = answer(p, q, s, delta, cap)
    if n is None or n > cap:
        continue
    if any(abs(error(m, p, q, s) / delta - 1) < 3e-7 for m in (n, max(0, n - 1))):
        continue
    if n:
        # the place where the two coins are equally likely stays clear of whole numbers
        place = (math.log((1 - s) / s) + n * math.log((1 - p) / (1 - q))) / (math.log(q / p) + math.log((1 - p) / (1 - q)))
        if abs(place - round(place)) < 1e-6:
            continue
    out.append(" ".join(text))
print("\n".join(out))
