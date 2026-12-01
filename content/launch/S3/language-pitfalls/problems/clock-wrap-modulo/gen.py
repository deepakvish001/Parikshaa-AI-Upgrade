# Args: seed n mode [m]. Prints one test: "n m", then n moves k, 1 per line.
# m is random from 2 to 10^9 unless given (and never a power of 2 unless given).
# Modes:
#   small  - m from 1 to 12, |k| <= 30 (the brute checks these)
#   random - k anywhere in -10^18..10^18
#   pile   - every k is within 10^9 of +10^18, so the total of the moves passes 9.2*10^18 after 10 moves
#   down   - every k is within 10^9 of -10^18
#   mixed  - half the moves are small (|k| <= 100), half are huge; about half are negative
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
E = 10**18
if len(args) > 3:
    m = int(args[3])
elif mode == "small":
    m = rng.randint(1, 12)
else:
    m = rng.randint(2, 10**9)
    while m & (m - 1) == 0:
        m = rng.randint(2, 10**9)
ks = []
for _ in range(n):
    if mode == "small":
        k = rng.randint(-30, 30)
    elif mode == "pile":
        k = E - rng.randint(0, 10**9)
    elif mode == "down":
        k = -E + rng.randint(0, 10**9)
    elif mode == "mixed":
        k = rng.randint(-100, 100) if rng.random() < 0.5 else rng.choice([1, -1]) * rng.randint(E // 2, E)
    else:
        k = rng.randint(-E, E)
    ks.append(k)
print("\n".join([f"{n} {m}"] + [str(k) for k in ks]))
