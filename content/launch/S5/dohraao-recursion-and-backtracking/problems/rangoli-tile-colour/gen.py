# Args: seed t kmin kmax [mode]. Prints one test: t questions "k r c" with kmin <= k <= kmax.
# Modes: random (default: r and c uniform in 1..2^k),
#        lower (r and c both in the bottom-right quarter about half the time: many swaps),
#        edges (r and c on a first, last, middle or next-to-middle line of the pattern),
#        light (only questions whose answer is "L").
import random
import sys

args = sys.stdin.readline().split()
seed, t, kmin, kmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def colour(r, c):
    return "D" if bin((r - 1) & (c - 1)).count("1") % 2 == 0 else "L"


def pick_edge(k):
    n = 1 << k
    half = n >> 1
    opts = [1, n, max(1, half), half + 1 if k > 0 else 1, max(1, half - 1), min(n, half + 2)]
    return rng.choice(opts)


lines = [str(t)]
for _ in range(t):
    while True:
        k = rng.randint(kmin, kmax)
        n = 1 << k
        if mode == "edges":
            r, c = pick_edge(k), pick_edge(k)
        elif mode == "lower" and k > 0 and rng.random() < 0.5:
            half = n >> 1
            r, c = rng.randint(half + 1, n), rng.randint(half + 1, n)
        else:
            r, c = rng.randint(1, n), rng.randint(1, n)
        if mode == "light" and colour(r, c) != "L":
            continue
        break
    lines.append(f"{k} {r} {c}")
print("\n".join(lines))
