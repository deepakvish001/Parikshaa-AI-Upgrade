# Args: seed slo shi [mode]. Picks a side s in slo..shi and prints the area s * s.
# Modes: range (default), edges (s is slo or shi).
import random
import sys

args = sys.stdin.readline().split()
seed, slo, shi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
s = rng.choice([slo, shi]) if mode == "edges" else rng.randint(slo, shi)
print(s * s)
