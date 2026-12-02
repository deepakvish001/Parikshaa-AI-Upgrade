# Args: seed q maxa maxb mode. Prints one test: q, then q lines "a b k".
# Size note: q is at most 10^4 and a line is at most 40 bytes, so the largest test is about 400 KB.
# Modes:
#   random - a uniform in 0..maxa, b uniform in 0..maxb, k uniform in 1..9
#   huge   - a and b near maxa / maxb (both up to 10^18), k uniform in 1..9
#   zeros  - a is a multiple of 10 (often of 10^9), so many answers are all zeros; b is sometimes 0
#   pad    - small a and b, k large, so most answers need leading zeros
#   kmax   - like random, but k = 9 every time (the largest modulus 10^9)
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxa, maxb = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = []
for _ in range(q):
    k = rng.randint(1, 9)
    if mode == "huge":
        a = rng.randint(max(0, maxa - maxa // 1000), maxa)
        b = rng.randint(max(0, maxb - maxb // 1000), maxb)
    elif mode == "zeros":
        a = 10 ** rng.randint(1, 9) * rng.randint(0, max(0, maxa // 10 ** 9))
        a = min(a, maxa)
        b = rng.choice([0, rng.randint(0, maxb)])
    elif mode == "pad":
        a = rng.randint(0, min(maxa, 30))
        b = rng.randint(0, min(maxb, 6))
        k = rng.randint(6, 9)
    elif mode == "kmax":
        a = rng.randint(0, maxa)
        b = rng.randint(0, maxb)
        k = 9
    else:
        a = rng.randint(0, maxa)
        b = rng.randint(0, maxb)
    lines.append(f"{a} {b} {k}")
print(q)
print("\n".join(lines))
