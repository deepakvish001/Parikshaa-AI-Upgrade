# Args: seed t mode. Prints t, then t numbers n (0..10^18), one per line.
# mode 0: random length 1..18 digits. mode 1: many trailing zeros. mode 2: 18-digit numbers.
# mode 3: small numbers 0..1000. mode 4: every n is 10^18. mode 5: a mix of all.
import random
import sys

args = sys.stdin.readline().split()
seed, t, mode = (int(x) for x in args[:3])
rng = random.Random(seed)
TOP = 10 ** 18


def one(m):
    if m == 0:
        k = rng.randint(1, 18)
        return rng.randint(10 ** (k - 1) if k > 1 else 0, 10 ** k - 1)
    if m == 1:
        k = rng.randint(1, 12)
        return rng.randint(1, 10 ** k - 1) * 10 ** rng.randint(1, 18 - k)
    if m == 2:
        return rng.randint(10 ** 17, TOP - 1)
    if m == 3:
        return rng.randint(0, 1000)
    if m == 4:
        return TOP
    return one(rng.choice([0, 1, 2, 3, 0, 1]))


print(t)
for _ in range(t):
    print(one(mode))
