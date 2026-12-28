import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, days, rows, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def clear(n, mean, S, day, dd):
    """Add a day to the state; True when the main direction holds at least 0.6 of the spread."""
    for r in day:
        n += 1
        gap = [r[i] - mean[i] for i in range(dd)]
        mean = [mean[i] + gap[i] / n for i in range(dd)]
        for i in range(dd):
            for j in range(dd):
                S[i][j] += gap[i] * gap[j] * (n - 1) / n
    trace = sum(S[i][i] for i in range(dd))
    square = sum(x * x for row in S for x in row)
    return n, mean, trace < 1e-7 or square >= 0.61 * trace * trace


out = [str(t)]
for _ in range(t):
    dd = d if t <= 4 else rng.randint(1, d)
    nights = days if t <= 4 else rng.randint(1, days)
    while True:
        base = [90000 if kind == "high" else rng.randint(-50, 50) for _ in range(dd)]
        width = 0.02 if kind == "high" else rng.choice([1, 10])
        way = [rng.choice([-1, 1]) * rng.uniform(0.2, 1) for _ in range(dd)]
        drift = [rng.uniform(-2, 2) * width if kind == "drift" else 0 for _ in range(dd)]
        n, mean, S, made, fine = 0, [0.0] * dd, [[0.0] * dd for _ in range(dd)], [], True
        for night in range(nights):
            b = rows if t <= 4 else rng.randint(0 if night else 1, rows)
            if kind == "ones":
                b = 1
            day = []
            for _ in range(b):
                pull = rng.gauss(0, 2) * width
                day.append([round(base[i] + way[i] * pull + drift[i] * night + rng.gauss(0, 0.25) * width, 3) for i in range(dd)])
            n, mean, fine = clear(n, mean, S, day, dd)
            made.append(day)
            if not fine:
                break
        if fine:
            break
    out.append("%d %d" % (dd, nights))
    for day in made:
        out.append(str(len(day)))
        out += [" ".join("%.3f" % x for x in r) for r in day]
print("\n".join(out))
