# Args: seed plo phi [mode]. Prints "p x y" with p in plo..phi, 0 <= x <= p and 0 <= y <= 100.
# Modes: range (default), tie (both coupons give the same price), close (coupon A's discount is 1 rupee
# more or less than coupon B's), edges (p is plo or phi, x is 0 or p, y is 0 or 100).
import random
import sys

args = sys.stdin.readline().split()
seed, plo, phi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
while True:
    if mode == "edges":
        p = rng.choice([plo, phi])
        x, y = rng.choice([0, p]), rng.choice([0, 100])
    else:
        p, y = rng.randint(plo, phi), rng.randint(0, 100)
        x = rng.randint(0, p)
        if mode == "tie":
            x = p * y // 100
        elif mode == "close":
            x = p * y // 100 + rng.choice([-1, 1])
    if 0 <= x <= p:
        break
print(p, x, y)
