import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

def rounds_ok(x, means, spread, rounds):
    """The fit in plain Python; False when a group gets too small or too flat."""
    k = len(means)
    w, mu, cov = [1.0 / k] * k, [tuple(m) for m in means], [(spread, 0.0, spread)] * k
    for _ in range(rounds):
        acc = [[0.0] * 6 for _ in range(k)]
        for a, b in x:
            logs = []
            for j in range(k):
                p, q, r = cov[j]
                det = p * r - q * q
                u, v = a - mu[j][0], b - mu[j][1]
                logs.append(math.log(w[j]) - 0.5 * math.log(det) - 0.5 * (r * u * u - 2 * q * u * v + p * v * v) / det)
            top = max(logs)
            part = [math.exp(v - top) for v in logs]
            total = sum(part)
            for j in range(k):
                s = part[j] / total
                for c, v in enumerate((1, a, b, a * a, a * b, b * b)):
                    acc[j][c] += s * v
        for j in range(k):
            size, a, b, aa, ab, bb = acc[j]
            if size < 1:
                return False
            a, b = a / size, b / size
            w[j], mu[j], cov[j] = size / len(x), (a, b), (aa / size - a * a, ab / size - a * b, bb / size - b * b)
            if cov[j][0] * cov[j][2] - cov[j][1] ** 2 < 0.01:
                return False
    return True

seed, t, n, kmax, rounds, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
done = 0
while done < t:
    k = kmax if kind == "full" else rng.randint(1, kmax)
    m = n if kind == "full" else rng.randint(min(n, 3 + 5 * (k - 1)), n)
    turns = rounds if kind == "full" else rng.randint(1, rounds)
    shapes = []
    for _ in range(k):
        s1, s2 = rng.uniform(0.6, 3), rng.uniform(0.6, 3)
        if kind == "round":
            s1 = s2 = 1.0
        if kind in ("tilt", "full"):
            s1, s2 = rng.uniform(2, 5), rng.uniform(0.3, 0.8)
        turn = 0 if kind == "straight" else rng.uniform(0, 3.14)
        shapes.append((rng.uniform(-9, 9), rng.uniform(-9, 9), s1, s2, math.cos(turn), math.sin(turn)))
    if kind == "wide":
        shapes = [(6 * a, 6 * b, 6 * c, 6 * d, e, f) for a, b, c, d, e, f in shapes]
    x = []
    for i in range(m):
        a, b, s1, s2, c, s = shapes[i % k]
        u, v = rng.gauss(0, s1), rng.gauss(0, s2)
        x.append((max(-100, min(100, round(a + c * u - s * v, 2))), max(-100, min(100, round(b + s * u + c * v, 2)))))
    rng.shuffle(x)
    means = [x[i] for i in rng.sample(range(m), k)] if kind != "full" else [(round(s[0], 2), round(s[1], 2)) for s in shapes]
    spread = rng.choice([1, 2, 4, 9.5]) * (20 if kind == "wide" else 1) / 2
    if not rounds_ok(x, means, spread, turns):
        continue
    done += 1
    out.append("%d %d %d %.2f" % (m, k, turns, spread))
    out += ["%.2f %.2f" % p for p in x + means]
print("\n".join(out))
