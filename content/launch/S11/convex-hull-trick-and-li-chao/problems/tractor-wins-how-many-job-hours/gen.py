import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
H = 10 ** 12
cards = []
if kind == "small":
    H = rng.randint(1, 30)
    cards = [(rng.randint(0, 40), rng.randint(0, 8)) for _ in range(n)]
elif kind == "ties":
    H = rng.randint(3, 20)
    cards = [(rng.choice([0, 6, 12, 18, 24]), rng.choice([0, 1, 2, 3])) for _ in range(n)]
elif kind == "concurrent":
    H = rng.randint(5, 25)
    x, top = rng.randint(1, H), 400
    cards = [(top - r * x + rng.choice([0, 0, 0, 1]), r) for r in (rng.randint(0, 9) for _ in range(n))]
elif kind == "envelope":
    H = rng.randint(5, 60)
    fee, at = 0, 0
    for k in range(n):
        cards.append((fee, n - k))
        at += rng.randint(0, 4)
        fee += at
    rng.shuffle(cards)
elif kind == "random":
    cards = [(rng.randint(0, 10 ** 12), rng.randint(0, 10 ** 6)) for _ in range(n)]
elif kind == "parabola" or kind == "parabola_noise":
    fee, at = 0, 0
    for k in range(n):
        cards.append((fee, 20 * (n - k)))
        at += 30 if kind == "parabola" else rng.randint(1, 59)
        fee += at * 20
    if kind == "parabola_noise":
        cards = [(max(0, f - rng.choice([0, 0, 0, 10 ** 8])), r) for f, r in cards]
    rng.shuffle(cards)
elif kind == "one_point":
    x = 999999
    cards = [(10 ** 12 - r * x, r) for r in (rng.randint(0, 10 ** 6) for _ in range(n))]
elif kind == "far":
    cards = [(10 ** 12 - rng.randint(0, 3), 0), (0, 1), (rng.randint(0, 5), 1)]
    cards += [(10 ** 12 - rng.randint(0, 10 ** 6), rng.choice([0, 1])) for _ in range(n - 3)]
else:
    H = rng.randint(1, 20)
    cards = [(rng.choice([5, 7]), rng.choice([3, 4])) for _ in range(n)]
print(len(cards), H)
for f, r in cards:
    print(f, r)
