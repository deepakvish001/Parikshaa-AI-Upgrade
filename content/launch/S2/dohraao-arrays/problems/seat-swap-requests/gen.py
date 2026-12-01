# Args: seed n q lo hi [mode]. Prints one test.
# Modes: random (default), ends (every request uses seat 1 or seat n), self (about half the
#        requests swap a seat with itself), same (every roll equal), chain (every request uses seat n),
#        inner (no request uses seat 1 or seat n; needs n >= 3).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
reqs = []
for _ in range(q):
    if mode == "ends":
        i = rng.choice([1, n])
        j = rng.randint(1, n)
    elif mode == "self":
        i = rng.randint(1, n)
        j = i if rng.random() < 0.5 else rng.randint(1, n)
    elif mode == "chain":
        i = n
        j = rng.randint(1, n)
    elif mode == "inner":
        i = rng.randint(2, n - 1)
        j = rng.randint(2, n - 1)
    else:
        i = rng.randint(1, n)
        j = rng.randint(1, n)
    if rng.random() < 0.5:
        i, j = j, i
    reqs.append(f"{i} {j}")
print(n, q)
print(" ".join(map(str, a)))
print("\n".join(reqs))
