import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, d, span, batch, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]


def clear(calls, start, size):
    # True when no choice is a near-tie
    c, m = [list(r) for r in start], [0] * len(start)
    for at in range(0, len(calls), size):
        jobs = []
        for x in calls[at:at + size]:
            far = [sum((a - b) ** 2 for a, b in zip(x, r)) for r in c]
            j = far.index(min(far))
            if any(q != j and far[q] - far[j] <= 0.00001 and c[q] != c[j] for q in range(len(c))):
                return False
            jobs.append(j)
        for x, j in zip(calls[at:at + size], jobs):
            m[j] += 1
            c[j] = [a + (b - a) / m[j] for a, b in zip(c[j], x)]
        if any(c[p] == c[q] and m[p] + m[q] > 0 for p in range(len(c)) for q in range(p)):
            return False
    return True


out = [str(t)]
for _ in range(t):
    while True:
        r = n if kind == "full" else rng.randint(1, n)
        q = k if kind == "full" else rng.randint(1, k)
        w = d if kind == "full" else rng.randint(1, d)
        size = min(r, batch if kind in ("full", "fixed") else rng.randint(1, batch))
        homes = [[rng.uniform(-span, span) for _ in range(w)] for _ in range(q)]
        calls = [[round(min(100.0, max(-100.0, h + rng.gauss(0, span / 4))), 3) for h in rng.choice(homes)] for _ in range(r)]
        start = [[round(rng.uniform(-span, span), 3) for _ in range(w)] for _ in range(q)]
        if kind == "twin":
            start = [list(rng.choice(start[:2])) for _ in range(q)]
        if kind == "far":
            start = [[100.0 - 0.5 * j] * w for j in range(q)]
        if n > 400 or clear(calls, start, size):
            break
    out.append("%d %d %d %d" % (r, q, w, size))
    out += [" ".join("%.3f" % v for v in row) for row in calls + start]
print("\n".join(out))
