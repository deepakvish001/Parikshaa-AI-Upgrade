# Args: seed mode. Prints one input: 1 integer n.
# Modes: small (1..60), mid (61..120), big (150..200), any (1..200).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
lo, hi = {"small": (1, 60), "mid": (61, 120), "big": (150, 200)}.get(mode, (1, 200))
print(rng.randint(lo, hi))
