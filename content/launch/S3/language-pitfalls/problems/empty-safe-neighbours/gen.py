# Args: seed q mode. Prints one test: q, then q lines "k a_1 ... a_k" (a list with k = 0 is the line "0").
# The total of all k is kept at most 60000.
# Modes:
#   small  - k from 0 to 6, values from -20 to 20 (the brute checks these)
#   random - k from 0 to 8, values anywhere in -2*10^9..2*10^9
#   big    - k from 0 to 8, values within 10^8 of +2*10^9 or -2*10^9 with random signs,
#            so most gaps are past 2147483647
#   empty  - 3 lists in 4 have k = 0 or k = 1; the rest have up to 6 values
#   long   - the 60000 values are shared by the q lists (long lists), anywhere in the range
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
V = 2 * 10**9
budget = 60000
lines = [str(q)]
for j in range(q):
    left = q - j
    if mode == "long":
        k = budget // left
    elif mode == "small":
        k = rng.randint(0, 6)
    elif mode == "empty":
        k = rng.randint(0, 1) if rng.random() < 0.75 else rng.randint(2, 6)
    else:
        k = rng.randint(0, 8)
    k = min(k, budget)
    budget -= k
    if mode == "small":
        vals = [rng.randint(-20, 20) for _ in range(k)]
    elif mode == "big":
        vals = [rng.choice([1, -1]) * rng.randint(V - 10**8, V) for _ in range(k)]
    else:
        vals = [rng.randint(-V, V) for _ in range(k)]
    lines.append(" ".join(map(str, [k] + vals)))
print("\n".join(lines))
