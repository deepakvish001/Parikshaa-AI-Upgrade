import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for case in range(t):
    big = kind == "full"
    m = n if big else rng.randint(max(8, n // 2), n)
    if big:
        span = rng.randint(2000, 9000)
    else:
        span = rng.randint(24, 300)
    first = rng.randint(1, 400) if kind == "early" else rng.randint(44000, 46000)
    every = list(range(first + 1, first + span))
    rng.shuffle(every)
    hidden = every[:max(8, int(len(every) * 0.35))]
    seen = every[len(hidden):]
    q = min(len(hidden), 1500 if big else rng.randint(6, 25))
    fresh = hidden[:q]
    days = [first, first + span] + seen[:6]
    while len(days) < m:
        days.append(rng.choice(seen))
    if kind == "sorted":
        days.sort()
        fresh.sort()
    else:
        rng.shuffle(days)
    swing = rng.uniform(30, 90) * rng.choice([-1, 1])
    turns = 1 if kind == "once" else 2 if kind in ("twice", "full") else rng.choice([1, 2])
    c = rng.uniform(-0.25, 0.25)
    k = rng.uniform(0.6, 0.8)
    base = rng.uniform(200, 500)
    noise = abs(swing) * (0.02 if m < 20 else 0.05 if m < 40 else 0.12)

    def price(d):
        z = (d - first) * 2 / span - 1
        return base + swing * ((z - c) ** 2 if turns == 1 else 2.6 * (z ** 3 - k * z))

    prices = [max(0.01, price(d) + rng.gauss(0, noise)) for d in days]
    out += ["%d %d" % (m, q), " ".join(map(str, days)), " ".join("%.2f" % p for p in prices), " ".join(map(str, fresh))]
print("\n".join(out))
