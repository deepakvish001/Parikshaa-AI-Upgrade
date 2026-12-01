# Args: seed total mode. Prints one input: t, then t garlands ("n", then n lowercase letters).
# total is the sum of n over all garlands (for 1-garland modes: the single n).
# Modes:
#   small  - up to 6 tiny garlands of 1 to 12 flowers from 1 to 3 colours (the brute checks these)
#   ends   - garlands whose first and last flower have the same colour
#   one    - many garlands of 1 colour only (also n = 1), mixed with others
#   many   - up to 10^4 short garlands from 2 colours
#   mono   - 1 garland of 1 colour
#   slow   - 1 garland: abab... for half of it, then 1 colour (a scan that restarts is slow)
#   random - random sizes, blocks of random length, up to 26 colours
import random
import string
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def split(total, lo, hi):
    sizes = []
    while total > 0:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


def blocks(n, colours, longest):
    out = []
    while len(out) < n:
        out.extend(rng.choice(colours) * rng.randint(1, longest))
    return "".join(out[:n])


gs = []
if mode == "small":
    for _ in range(rng.randint(1, 6)):
        gs.append(blocks(rng.randint(1, 12), string.ascii_lowercase[:rng.randint(1, 3)], 4))
elif mode == "ends":
    for n in split(total, 2, 40000):
        g = list(blocks(n, "pqrs", rng.choice([1, 3, 50])))
        g[-1] = g[0]
        gs.append("".join(g))
elif mode == "one":
    for n in split(total, 1, 300)[:10**4]:
        gs.append(rng.choice(string.ascii_lowercase) * n if rng.random() < 0.6 else blocks(n, "ab", 5))
elif mode == "mono":
    gs.append(rng.choice(string.ascii_lowercase) * total)
elif mode == "slow":
    half = total // 2
    gs.append("ab" * (half // 2) + "c" * (total - 2 * (half // 2)))
else:
    sizes = split(total, 1, 20) if mode == "many" else split(total, 1, 60000)
    for n in sizes[:10**4]:
        cols = "xy" if mode == "many" else string.ascii_lowercase[:rng.randint(2, 26)]
        gs.append(blocks(n, cols, rng.choice([1, 2, 5, 30])))
print(len(gs))
print("\n".join(f"{len(g)}\n{g}" for g in gs))
