# Args: seed t total mode. Prints t cases whose n add up to total (total >= t).
# mode 0: random lengths 1..10^18 (the gcd is almost always 1).
# mode 1: every length is a multiple of one big random number g.
# mode 2: all lengths of a case are equal. mode 3: small lengths 1..1000 with small common factors.
# mode 4: a mix of the modes above, chosen per case.
import random
import sys

args = sys.stdin.readline().split()
seed, t, total, mode = (int(x) for x in args[:4])
rng = random.Random(seed)
TOP = 10 ** 18
sizes = [1] * t
for _ in range(total - t):
    sizes[rng.randrange(t)] += 1


def case(n, m):
    if m == 0:
        return [rng.randint(1, TOP) for _ in range(n)]
    if m == 1:
        g = rng.randint(1, 10 ** rng.randint(1, 17))
        return [g * rng.randint(1, TOP // g) for _ in range(n)]
    if m == 2:
        v = rng.randint(1, TOP)
        return [v] * n
    g = rng.choice([1, 2, 3, 5, 6, 12, 25])
    return [g * rng.randint(1, 1000 // g) for _ in range(n)]


print(t)
for n in sizes:
    m = mode if mode != 4 else rng.choice([0, 1, 1, 2, 3])
    print(n)
    print(*case(n, m))
