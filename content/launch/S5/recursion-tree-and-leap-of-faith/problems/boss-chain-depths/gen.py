# Args: seed n mode [param]. Prints one test: n, then boss[1..n] (0 = a top boss).
# The company is built in a random "joining order": everyone's boss joined before them, so there is
# never a cycle. Then the ids 1..n are shuffled, so a boss can have a bigger id than the employee.
# Modes:
#   random  boss is a random earlier person; param = chance in percent to be a top boss (default 5)
#   deep    boss is one of the last `param` people who joined (default 3): long, thin trees
#   chain   one chain 1 <- 2 <- ... <- n (shuffled ids): depth n
#   chains  many chains, each `param` long (default 10)
#   star    `param` top bosses (default 1), everyone else directly under one of them
#   broom   a chain of `param` people (default n / 2), everyone else under the last one of the chain
#   tops    everyone is a top boss
#   zigzag  one chain whose ids go 1, n, 2, n - 1, ... from the top: the next boss is now bigger, now smaller
#   revchain  boss[i] = i + 1, boss[n] = 0 (ids NOT shuffled: every boss has a bigger id)
#   fwdchain  boss[i] = i - 1, boss[1] = 0 (ids NOT shuffled: every boss has a smaller id)
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
param = int(args[3]) if len(args) > 3 else None
rng = random.Random(seed)

par = [-1] * n  # par[k] = joining position of k's boss, -1 for a top boss
if mode == "random":
    p = 5 if param is None else param
    for k in range(1, n):
        par[k] = -1 if rng.randrange(100) < p else rng.randrange(k)
elif mode == "deep":
    w = 3 if param is None else param
    for k in range(1, n):
        par[k] = rng.randrange(max(0, k - w), k)
elif mode in ("chain", "revchain", "fwdchain", "zigzag"):
    for k in range(1, n):
        par[k] = k - 1
elif mode == "chains":
    L = 10 if param is None else param
    for k in range(1, n):
        par[k] = -1 if k % L == 0 else k - 1
elif mode == "star":
    s = 1 if param is None else param
    for k in range(s, n):
        par[k] = rng.randrange(s)
elif mode == "broom":
    L = n // 2 if param is None else param
    for k in range(1, n):
        par[k] = k - 1 if k < L else L - 1
elif mode == "tops":
    pass
else:
    raise SystemExit("unknown mode " + mode)

if mode == "revchain":
    label = [n - k for k in range(n)]   # position 0 (the top) is id n
elif mode == "fwdchain":
    label = [k + 1 for k in range(n)]   # position 0 (the top) is id 1
elif mode == "zigzag":
    label = [k // 2 + 1 if k % 2 == 0 else n - k // 2 for k in range(n)]
else:
    label = list(range(1, n + 1))
    rng.shuffle(label)

boss = [0] * (n + 1)
for k in range(n):
    boss[label[k]] = 0 if par[k] == -1 else label[par[k]]
print(n)
print(" ".join(map(str, boss[1:])))
