import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
cards, asks = [], []
top = 10 ** 9
if kind == "small":
    cards = [(rng.randint(0, 60), rng.randint(0, 9)) for _ in range(n)]
elif kind == "twins":
    base = [(rng.randint(0, 30), rng.randint(0, 6)) for _ in range(3)]
    cards = [rng.choice(base) for _ in range(n)]
elif kind == "samerate":
    cards = [(rng.randint(0, 30), rng.choice([2, 5])) for _ in range(n)]
elif kind == "hidden":
    cards = [(0, 20), (40, 6), (130, 1)]
    cards += [(rng.randint(30, 200), rng.randint(3, 25)) for _ in range(n - 3)]
    rng.shuffle(cards)
elif kind == "concurrent":
    x = rng.randint(1, 10)
    cards = [(200 - r * x, r) for r in (rng.randint(0, 12) for _ in range(n))]
elif kind == "random":
    cards = [(rng.randint(0, 10 ** 12), rng.randint(0, 10 ** 6)) for _ in range(n)]
elif kind in ("parabola", "layers"):
    fee, at = 0, 0
    for k in range(n):
        cards.append((fee, 40 * (n - k)))
        at += 40
        fee += at * 40
    if kind == "layers":
        half = n // 2
        cards = cards[::2][:half]
        cards += [(f + rng.randint(1, 500), r) for f, r in cards]
        while len(cards) < n:
            cards.append((10 ** 12, 10 ** 6))
    rng.shuffle(cards)
elif kind == "oneking":
    cards = [(0, 0)]
    cards += [(rng.randint(10 ** 11, 10 ** 12), rng.randint(1, 10 ** 6)) for _ in range(n - 1)]
    rng.shuffle(cards)
else:
    cards = [(10 ** 12 - rng.randint(0, 3), 10 ** 6 - rng.randint(0, 2)) for _ in range(n)]
for _ in range(q):
    if kind in ("small", "twins", "samerate", "hidden", "concurrent"):
        a = rng.randint(1, 15)
        b = a if rng.random() < 0.3 else rng.randint(1, 30)
    elif kind in ("parabola", "layers"):
        a = rng.randint(1, 40 * n)
        b = max(1, a + rng.randint(-60, 60))
    else:
        a = rng.randint(1, top)
        b = a if rng.random() < 0.3 else rng.randint(1, top)
    asks.append((a, b))
print(len(cards), len(asks))
for f, r in cards:
    print(f, r)
for a, b in asks:
    print(a, b)
