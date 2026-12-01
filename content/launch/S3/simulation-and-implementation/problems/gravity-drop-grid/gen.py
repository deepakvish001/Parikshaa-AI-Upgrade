# Args: seed n m mode. Prints one input: "n m", then n rows of m characters from . * #.
# Modes:
#   small  - n and m from 1 to 6 (the brute checks these); n and m are ignored
#   rain   - the top quarter is full of pebbles, the rest empty: pebbles fall far
#   pegs   - many pegs, so pebbles stop on pegs and on each other
#   full   - pebbles everywhere, a few pegs
#   stairs - every column has a peg at a different height
#   random - random density of pebbles and pegs
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def cell(p_star, p_peg):
    x = rng.random()
    return "*" if x < p_star else "#" if x < p_star + p_peg else "."


if mode == "small":
    n, m = rng.randint(1, 6), rng.randint(1, 6)
    ps, pp = rng.random() * 0.6, rng.random() * 0.3
    g = [[cell(ps, pp) for _ in range(m)] for _ in range(n)]
elif mode == "rain":
    g = [["*" if r < n // 4 else "." for _ in range(m)] for r in range(n)]
elif mode == "pegs":
    g = [[cell(0.3, 0.25) for _ in range(m)] for _ in range(n)]
elif mode == "full":
    g = [[cell(0.97, 0.03) for _ in range(m)] for _ in range(n)]
elif mode == "stairs":
    g = [[cell(0.4, 0.0) for _ in range(m)] for _ in range(n)]
    for c in range(m):
        g[(c * 7) % n][c] = "#"
else:
    ps, pp = rng.uniform(0.05, 0.6), rng.uniform(0.0, 0.2)
    g = [[cell(ps, pp) for _ in range(m)] for _ in range(n)]
print(n, m)
print("\n".join("".join(row) for row in g))
