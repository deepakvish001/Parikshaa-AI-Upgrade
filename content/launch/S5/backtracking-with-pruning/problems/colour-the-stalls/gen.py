# Args: seed n c [mode] [p]. Prints one test: n stalls, c colours (random letters in random order).
# Modes: free (every stall '?'), mix (default: each stall is pre-coloured with chance p percent, any colour,
#        so clashes can happen), valid (pre-colours taken from one real colouring: at least one answer),
#        clash (like valid, then one pre-coloured pair of neighbours is forced equal: answer 0),
#        edges (only the first and last stalls are pre-coloured).
import random
import sys

args = sys.stdin.readline().split()
seed, n, c = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "mix"
p = int(args[4]) if len(args) > 4 else 30
rng = random.Random(seed)
colours = "".join(rng.sample("RGBYOPW", c))

if mode == "free":
    pattern = ["?"] * n
elif mode == "mix":
    pattern = [rng.choice(colours) if rng.randrange(100) < p else "?" for _ in range(n)]
else:
    # one real colouring (needs c >= 2 when n >= 2)
    real = [rng.choice(colours)]
    for _ in range(n - 1):
        real.append(rng.choice([x for x in colours if x != real[-1]] or colours))
    pattern = [real[i] if rng.randrange(100) < p else "?" for i in range(n)]
    if mode == "edges":
        pattern = ["?"] * n
        pattern[0], pattern[-1] = real[0], real[-1]
    elif mode == "clash" and n >= 2:
        i = rng.randrange(n - 1)
        x = rng.choice(colours)
        pattern[i] = pattern[i + 1] = x
print(n, c)
print(colours)
print("".join(pattern))
