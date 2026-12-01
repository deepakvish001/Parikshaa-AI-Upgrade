# Args: seed n mode. Prints one test.
# Modes:
#   random - p_i anywhere in 1..i-1
#   chain  - p_i = i - 1 (one long line: depth n - 1)
#   star   - p_i = 1 (every node hangs from the root)
#   broom  - a chain over the first half, then every other node hangs from the end of the chain
#   deep   - p_i = i - 1, i - 2 or i - 3 (a deep, thin tree)
#   binary - p_i = i // 2 (a balanced tree, depth about log2 n)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
half = max(1, n // 2)
parents = []
for i in range(2, n + 1):
    if mode == "chain":
        p = i - 1
    elif mode == "star":
        p = 1
    elif mode == "broom":
        p = i - 1 if i <= half else half
    elif mode == "deep":
        p = max(1, i - rng.randint(1, 3))
    elif mode == "binary":
        p = i // 2
    else:
        p = rng.randint(1, i - 1)
    parents.append(p)
print(n)
print(" ".join(map(str, parents)))
