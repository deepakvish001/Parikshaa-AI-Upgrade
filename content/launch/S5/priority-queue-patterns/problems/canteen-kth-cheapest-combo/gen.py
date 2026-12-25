# Args: seed n m k [mode]. Prints one test. k = 0 picks k at random in 1..min(n * m, 200000);
# k = -1 takes the largest allowed k, min(n * m, 200000).
# Modes: random (prices in 1..1.5 * 10^9), small (1..10: many equal combo prices), big (near 1.5 * 10^9:
#        sums pass 2^31 - 1), same (one price on each menu: every combo the same), steps (prices that
#        are multiples of 100: many ties between different rows), onerow (one main is far cheaper than the
#        rest: the k cheapest all use it, so looking at only the first few drinks fails), onecol (the same
#        with one cheap drink), lattice (both menus are 1000, 2000, ... shuffled: different pairs share a
#        price, so remembering visited sums instead of pairs fails).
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


def cheap_one(size):
    xs = [1] + [rng.randint(10**9, HI) for _ in range(size - 1)]
    rng.shuffle(xs)
    return xs


def lattice(size):
    xs = [1000 * (i + 1) for i in range(size)]
    rng.shuffle(xs)
    return xs


if mode in ("onerow", "onecol"):
    spread = [rng.randint(1, 10**6) for _ in range(m if mode == "onerow" else n)]
    a, b = (cheap_one(n), spread) if mode == "onerow" else (spread, cheap_one(m))
elif mode == "lattice":
    a, b = lattice(n), lattice(m)
else:
    a, b = menu(n), menu(m)
print(n, m, k)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
