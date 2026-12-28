import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, kind = A
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "rich")
    nn = n if full else rng.randint(1, n)
    qq = q if full else rng.randint(1, q)
    if kind in ("tie", "twins"):
        anger, fee, share = rng.choice([4, 10, 20]), rng.choice([1, 2, 5]), rng.choice([50, 100])
        amount = [rng.choice([10, 20, 40]) for _ in range(nn)]
        risk = [rng.choice([0, 20, 50, 80, 100]) for _ in range(nn)]
        if kind == "twins":
            amount = [rng.choice([10, 40]) for _ in range(nn)]
            risk = [50] * nn
            anger, fee, share = 20, 5, rng.choice([80, 100])
    else:
        anger, fee, share = rng.randint(100, 900), rng.randint(5, 80), rng.randint(50, 100)
        if kind == "free":
            fee, share = 0, 100
        if kind == "dear":
            fee = rng.randint(200, 1000)
        if kind == "blind":
            share = rng.randint(0, 10)
        top = 6 if kind == "rich" else 4.3
        if kind == "rich":
            anger = rng.randint(20000, 100000)
        amount = [min(1000000, max(1, int(10 ** rng.uniform(1.5, top)))) for _ in range(nn)]
        risk = [min(100, int(100 * rng.random() ** 2.5)) for _ in range(nn)]
    most = min(50000, nn + 2)
    teams = [rng.randint(0, most) for _ in range(qq)]
    out += ["%d %d %d %d %d" % (nn, qq, anger, fee, share), " ".join(map(str, amount)), " ".join(map(str, risk)), " ".join(map(str, teams))]
print("\n".join(out))
