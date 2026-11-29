# Args: seed n lo hi qlo qhi [mode]. Prints one test: n bill lines, price in lo..hi, qty in qlo..qhi.
# Modes: random (default), trap (the item with the biggest price has qty 1, another item has a bigger line cost),
#        ties (many lines share the same line cost, as price x qty and qty x price; needs hi, qhi >= 1000),
#        same (every line has price hi and qty qhi), long (every name has 20 letters).
import random
import string
import sys

POOL = ["Rice", "Pen", "Notebook", "Bag", "Chalk", "Duster", "Glue", "Atta", "Ghee", "Sugar", "Dal", "Soap",
        "Tea", "Biscuit", "Fan", "Cooler", "Bulb", "Wire", "Bucket", "Mug", "Broom", "Mop", "Towel", "Bedsheet",
        "Pillow", "Kurta", "Saree", "Dupatta", "Chappal", "Umbrella", "Lantern", "Matchbox", "Candle", "Diya",
        "Ladoo", "Barfi", "Jalebi", "Samosa", "Kachori", "Lassi"]

args = sys.stdin.readline().split()
seed, n, lo, hi, qlo, qhi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)


def name():
    if mode == "long":
        return "".join(rng.choice(string.ascii_letters) for _ in range(20))
    if rng.random() < 0.7:
        return rng.choice(POOL)
    k = rng.randint(1, 20)
    return rng.choice(string.ascii_uppercase) + "".join(rng.choice(string.ascii_lowercase) for _ in range(k - 1))


rows = []
if mode == "same":
    rows = [(hi, qhi)] * n
elif mode == "ties":
    a, b = rng.randint(2, 1000), rng.randint(2, 1000)
    for _ in range(n):
        if rng.random() < 0.5:
            rows.append((a, b) if rng.random() < 0.5 else (b, a))
        else:
            rows.append((rng.randint(1, a), rng.randint(1, b)))
elif mode == "trap":
    rows = [(rng.randint(lo, hi // 2), rng.randint(qlo, qhi)) for _ in range(n)]
    k = rng.randrange(n)
    rows[k] = (hi, 1)
    j = rng.randrange(n)
    while n > 1 and j == k:
        j = rng.randrange(n)
    if n > 1:
        rows[j] = (hi // 2, max(qhi, 3))
else:
    rows = [(rng.randint(lo, hi), rng.randint(qlo, qhi)) for _ in range(n)]
lines = [str(n)]
for p, q in rows:
    lines.append(f"{name()} {p} {q}")
print("\n".join(lines))
