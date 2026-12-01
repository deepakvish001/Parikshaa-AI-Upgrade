# Args: seed t [mode]. Prints one test: t pairs of lowercase letters "a b".
# Modes: random (default), wrap (b comes before a, so the bus goes round), same (a equals b),
#        ahead (b comes after a), all (every one of the 676 pairs once, shuffled; t is ignored).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
L = "abcdefghijklmnopqrstuvwxyz"
pairs = []
if mode == "all":
    pairs = [(x, y) for x in L for y in L]
    rng.shuffle(pairs)
else:
    for _ in range(t):
        if mode == "same":
            x = rng.choice(L)
            pairs.append((x, x))
            continue
        i, j = rng.randrange(26), rng.randrange(26)
        while (mode == "wrap" and j >= i) or (mode == "ahead" and j <= i):
            i, j = rng.randrange(26), rng.randrange(26)
        pairs.append((L[i], L[j]))
print(len(pairs))
print("\n".join(f"{x} {y}" for x, y in pairs))
