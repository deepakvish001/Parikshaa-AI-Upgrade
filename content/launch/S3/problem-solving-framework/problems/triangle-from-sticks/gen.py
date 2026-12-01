# Args: seed n mode [maxlen]. Prints one test: n, then n rod lengths on 1 line.
# Modes:
#   random - lengths from 1 to maxlen (default 2*10^9)
#   small  - lengths from 1 to 12 (many ties and flat triples; the brute checks these)
#   fibtop - a few short rods, then a chain where every rod is the sum of the 2 below it (flat
#            triples at the top, the real triangle is far down); n is capped at the chain size
#   big    - lengths from 1500000000 to 2*10^9 (every sum of 2 passes 2^31 - 1)
#   grow   - every rod at least the sum of the 2 below it: the answer is NO
#   dup    - only 3 different lengths
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
top = int(args[3]) if len(args) > 3 else 2 * 10**9
rng = random.Random(seed)
B = 2 * 10**9
if mode == "small":
    a = [rng.randint(1, 12) for _ in range(n)]
elif mode == "big":
    a = [rng.randint(1500000000, B) for _ in range(n)]
elif mode in ("fibtop", "grow"):
    x = rng.randint(2, 3)
    y = x + rng.randint(1, 3)
    chain = [x, y]
    while True:
        z = x + y + (0 if mode == "fibtop" else rng.randint(0, 2))
        if z > B:
            break
        chain.append(z)
        x, y = y, z
    if mode == "fibtop":
        # the top n - 3 rods of the chain (every 3 neighbours lie flat), and 3 rods of length 1
        a = chain[-(n - 3):] + [1, 1, 1]
    else:
        a = chain[:n]
    rng.shuffle(a)
elif mode == "dup":
    vals = [rng.randint(1, top) for _ in range(3)]
    a = [rng.choice(vals) for _ in range(n)]
else:
    a = [rng.randint(1, top) for _ in range(n)]
print(len(a))
print(" ".join(map(str, a)))
