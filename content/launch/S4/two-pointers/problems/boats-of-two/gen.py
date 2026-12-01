# Args: seed n cap mode. Prints one test: "n cap", then n weights, each from 1 to cap.
# With cap up to 10^6 a weight is at most 7 digits, so n = 10^5 weights stay near 800 KB.
# Modes:
#   random - weights uniform in 1..cap
#   light  - weights in 1..cap // 3 (any 2 fit; 3 often fit too, which a 3-per-boat bug uses)
#   heavy  - weights above cap // 2 (no 2 people fit: n boats)
#   half   - weights close to cap // 2 (whether a pair fits depends on a few units)
#   exact  - people come in pairs x and cap - x, shuffled (every best boat is exactly full)
#   skew   - 1/3 very light, 2/3 heavy (the heaviest must take the lightest)
import random
import sys

args = sys.stdin.readline().split()
seed, n, cap = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "light":
    w = [rng.randint(1, max(1, cap // 3)) for _ in range(n)]
elif mode == "heavy":
    w = [rng.randint(cap // 2 + 1, cap) for _ in range(n)]
elif mode == "half":
    d = max(1, cap // 50)
    w = [min(cap, max(1, cap // 2 + rng.randint(-d, d))) for _ in range(n)]
elif mode == "exact":
    w = []
    while len(w) + 2 <= n:
        x = rng.randint(1, cap - 1) if cap > 1 else 1
        w += [x, cap - x] if cap > 1 else [1]
    while len(w) < n:
        w.append(rng.randint(1, cap))
    rng.shuffle(w)
elif mode == "skew":
    w = [rng.randint(1, max(1, cap // 10)) if rng.random() < 1 / 3 else rng.randint(max(1, cap * 6 // 10), cap)
         for _ in range(n)]
else:
    w = [rng.randint(1, cap) for _ in range(n)]
print(n, cap)
print(" ".join(map(str, w)))
