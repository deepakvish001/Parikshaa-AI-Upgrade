import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
t = 500 if kind == "big" else rng.randint(1, 6)
print(t)
def clock():
    if kind == "edge":
        return rng.choice(["00:00", "23:59", "00:01", "12:00", "09:09", "10:10"])
    return "%02d:%02d" % (rng.randrange(24), rng.randrange(60))
for _ in range(t):
    if kind == "zero":
        d = rng.choice([0, 1440, -1440, 2880])
    elif kind == "back":
        d = -rng.randint(1, 3000)
    elif kind == "big":
        d = rng.choice([-100000, 100000, rng.randint(-100000, 100000)])
    elif kind == "small":
        d = rng.randint(-10, 70)
    else:
        d = rng.randint(-2000, 2000)
    parts = []
    for _ in range(rng.randint(1, 18 if kind == "big" else 5)):
        r = rng.random()
        if r < 0.55:
            parts.append(rng.choice(["{}", "({})", "cut@{},", "{}-{}", "x{}y"]).replace("{}", clock()))
        else:
            parts.append(rng.choice(["scene", "12", "take", "Lights:", "lunch", "-", "2026", "7"]))
    text = " ".join(parts)
    print(d, text[:200].strip() if len(text) <= 200 else " ".join(parts[:8]))
