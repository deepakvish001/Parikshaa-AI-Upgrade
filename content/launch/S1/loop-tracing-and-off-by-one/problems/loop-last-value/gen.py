# Args: seed [mode]. Prints "a b k" with -2*10^9 <= a, b <= 2*10^9, 1 <= k <= 10^9,
# and at most 10^6 rounds of for (i = a; i < b; i += k).
# Modes: any (default), small (small numbers), exact (b - a is a multiple of k, so i lands on b),
# empty (a >= b, 0 rounds), top (b near 2*10^9 and a big k, so i + k passes 2^31 - 1),
# many (close to 10^6 rounds).
import random
import sys

LO, HI, KMAX, RMAX = -2 * 10 ** 9, 2 * 10 ** 9, 10 ** 9, 10 ** 6
args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "small":
    a, b, k = rng.randint(-50, 50), rng.randint(-50, 60), rng.randint(1, 10)
elif mode == "exact":
    k = rng.randint(1, 20)
    a = rng.randint(-100, 100)
    b = a + k * rng.randint(1, 15)
elif mode == "empty":
    b = rng.randint(LO, HI)
    a = rng.randint(b, HI)
    k = rng.randint(1, KMAX)
elif mode == "top":
    b = rng.randint(HI - 1000, HI)
    k = rng.randint(KMAX // 2, KMAX)
    a = b - rng.randint(1, 3 * k)
elif mode == "many":
    k = rng.randint(1, 2000)
    rounds = rng.randint(RMAX - 1000, RMAX)
    a = rng.randint(LO, HI - k * rounds)
    b = a + k * (rounds - 1) + rng.randint(1, k)
else:
    a, b = rng.randint(LO, HI), rng.randint(LO, HI)
    need = 1 if b <= a else -(-(b - a) // RMAX)
    k = rng.randint(need, KMAX)
print(a, b, k)
