# Args: seed n mode [dmax]. Prints one tree of n people (n >= 2) rooted at person 1, as the
# seniors p_2..p_n, then the dues d_1..d_n in 0..dmax (default 10^6).
# Labels 2..n are shuffled, so a senior can have a larger number than her junior.
# Modes: random; chain (one line from 1: depth n - 1); star (everybody under 1);
#        wide (a shallow bushy tree); broom (a chain of n/2, then a star at its end);
#        caterpillar (a chain where every chain person also has leaf juniors).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
dmax = int(args[3]) if len(args) > 3 else 10**6
rng = random.Random(seed)

labels = list(range(2, n + 1))
rng.shuffle(labels)
order = [1] + labels
par = [0] * (n + 1)
if mode == "chain":
    for k in range(1, n):
        par[order[k]] = order[k - 1]
elif mode == "star":
    for k in range(1, n):
        par[order[k]] = 1
elif mode == "wide":
    for k in range(1, n):
        par[order[k]] = order[rng.randint(0, max(0, min(k - 1, k // 8)))]
elif mode == "broom":
    half = max(2, n // 2)
    for k in range(1, n):
        par[order[k]] = order[k - 1] if k < half else order[half - 1]
elif mode == "caterpillar":
    spine = [1]
    for k in range(1, n):
        if rng.random() < 0.5 or len(spine) == 1:
            par[order[k]] = spine[-1]
            spine.append(order[k])
        else:
            par[order[k]] = spine[-2]
else:
    for k in range(1, n):
        par[order[k]] = order[rng.randint(max(0, k - 50) if rng.random() < 0.5 else 0, k - 1)]
print(n)
print(" ".join(str(par[i]) for i in range(2, n + 1)))
print(" ".join(str(rng.choice([rng.randint(0, dmax), dmax - rng.randint(0, dmax // 10)])) for _ in range(n)))
