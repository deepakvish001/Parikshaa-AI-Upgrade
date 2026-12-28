import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, c, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    b = c if kind == "full" else rng.randint(1, c)
    truth = [rng.randint(100, 900) if kind == "full" else rng.randint(20, 60) for _ in range(a)]
    guess = []
    for y in truth:
        r = rng.gauss(0, 8)
        if rng.random() < 0.2:
            r *= 8
        if kind == "low":
            r = -abs(r) - 2
        if kind == "join":
            r = rng.choice([-5, -2, 0, 2, 5])
        guess.append(min(1000, max(0, round(y + r, 1))))
    if kind == "join":
        deltas = [rng.choice([2, 5]) for _ in range(b)]
    else:
        deltas = [rng.choice([0.1, 0.5, 1.5, 3, 10, 40, round(rng.uniform(0.1, 30), 1)]) for _ in range(b)]
    out.append("%d %d" % (a, b))
    out += [" ".join("%.1f" % x for x in row) for row in (guess, truth, deltas)]
print("\n".join(out))
