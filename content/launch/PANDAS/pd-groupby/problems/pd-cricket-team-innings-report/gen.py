import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
teams = ["Kites", "Lions", "Royals", "Tigers", "Aces", "Zebras"]
print(t)
left = 12000
for c in range(t):
    n = rng.randint(1, size)
    if kind == "full":
        n = size
    n = max(1, min(n, left - (t - c - 1)))
    left -= n
    use = teams[: rng.randint(1, 3 if kind in ("ties", "guest") else 6)]
    m = rng.randint(0, max(1, n // len(use)))
    print(n, m)
    for i in range(n):
        guest = {"guest": 50, "allguest": 100}.get(kind, 15)
        team = "-" if rng.randint(1, 100) <= guest else rng.choice(use)
        if kind == "ties":
            runs = rng.choice(["NA", "0", "0", "1"])
        else:
            runs = "NA" if rng.randint(1, 100) <= 25 else "0" if rng.randint(1, 100) <= 20 else str(rng.randint(1, 200))
        print(team, "p" + str(rng.randint(1, 50)), runs)
