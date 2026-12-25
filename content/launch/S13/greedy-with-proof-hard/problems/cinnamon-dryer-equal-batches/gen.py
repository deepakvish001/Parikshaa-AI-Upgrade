import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, p, kind, spread, slack = A[1], A[2], A[3], A[4], A[5]
rows = []
if kind == "gaps":
    # urgent batches leave gaps that are just large enough, or one minute too small, for the patient ones
    t = rng.randint(0, p)
    urgent = max(1, n // 2)
    for i in range(urgent):
        rows.append((t, t + p + rng.randint(0, slack)))
        t += p + rng.choice([0, p - 1, p, p + 1, 2 * p - 1, 2 * p])
    for i in range(n - urgent):
        rows.append((rng.randint(0, max(1, t // 2)), t + rng.randint(0, 2 * p)))
elif kind == "pairs":
    # two urgent batches come together a little after a patient one could start
    t = 0
    while len(rows) < n:
        s = t + rng.randint(1, p)
        both = rng.randint(2, 3)
        for _ in range(both):
            rows.append((s, s + both * p + rng.randint(0, slack)))
        rows.append((t + rng.randint(0, max(0, s - t - 1)), 10**9 if n > 100 else t + 12 * p))
        t = s + both * p + rng.randint(0, p)
    rows = rows[:n]
elif kind == "chain":
    # each group pushes the group before it to an earlier start
    t = n * p * 2
    for i in range(n):
        r = t - rng.randint(0, p)
        rows.append((max(0, r), t + p + rng.randint(0, slack)))
        t -= rng.choice([p, p, p + rng.randint(0, p)])
    patient = rng.randrange(n)
    rows[patient] = (0, rows[patient][1] + p)
elif kind == "together":
    r = rng.randint(0, spread)
    rows = [(r, r + rng.randint(1, n * p + slack)) for _ in range(n)]
elif kind == "samedue":
    d = rng.randint(p, spread + n * p)
    rows = [(rng.randint(0, spread), d) for _ in range(n)]
elif kind == "opposite":
    # early batches are patient, late ones are urgent
    for i in range(n):
        r = i * spread // n + rng.randint(0, max(1, spread // n))
        rows.append((r, r + p + slack + (n - i) * p))
elif kind == "late":
    rows = [(10**9 - rng.randint(0, spread), rng.randint(1, max(1, slack))) for _ in range(n)]
else:
    for i in range(n):
        r = rng.randint(0, spread)
        rows.append((r, r + p + rng.randint(0, slack)))
rng.shuffle(rows)
print(n, p)
for r, d in rows:
    print(min(r, 10**9), max(1, min(d, 10**9)))
