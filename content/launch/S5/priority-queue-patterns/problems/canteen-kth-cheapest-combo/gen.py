# Args: seed n m k [mode]. Prints one test. k = 0 picks k at random in 1..min(n * m, 200000);
# k = -1 takes the largest allowed k, min(n * m, 200000).
# Modes: random (prices in 1..1.5 * 10^9), small (1..10: many equal combo prices), big (near 1.5 * 10^9:
#        sums pass 2^31 - 1), same (one price on each menu: every combo the same), steps (prices that
#        are multiples of 100: many ties between different rows).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, k = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
top = min(n * m, 200000)
if k == 0:
    k = rng.randint(1, top)
elif k == -1:
    k = top
HI = 1500000000


def menu(size):
    if mode == "small":
        return [rng.randint(1, 10) for _ in range(size)]
    if mode == "big":
        return [rng.randint(HI - 10**6, HI) for _ in range(size)]
    if mode == "same":
        x = rng.randint(1, HI)
        return [x] * size
    if mode == "steps":
        return [100 * rng.randint(1, 50) for _ in range(size)]
    return [rng.randint(1, HI) for _ in range(size)]


a, b = menu(n), menu(m)
print(n, m, k)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
