import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: id n q restarts [mode]. restarts is the chance of R per 1000 lines.
# mode "every": restarts is the number of draws between two R lines.
# mode "bigseed": a seed close to the largest one.

n, q, restarts = A[1], A[2], A[3]
mode = A[4] if len(A) > 4 else ""
seed = rng.randint(1, 2147483646)
if mode == "bigseed":
    seed = 2147483646 - rng.randrange(1000)
print(n, seed, q)
for i in range(q):
    if mode == "every":
        # R after every `restarts` draws
        print("R" if i % (restarts + 1) == restarts else "D")
    elif i != 0 and rng.randrange(1000) < restarts:
        print("R")
    else:
        print("D")
