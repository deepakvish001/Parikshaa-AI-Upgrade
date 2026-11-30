# Args: seed n q maxv [mode]. Prints one test.
# Modes: random (default; about 1 query in 10 has i = j), self (every query has i = j),
#        ends (every query swaps shelf 1 and shelf n), equal (every shelf starts with the same count).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, maxv = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "equal":
    v = rng.randint(0, maxv)
    a = [v] * n
else:
    a = [rng.randint(0, maxv) for _ in range(n)]
if mode == "self":
    a = [rng.randint(1, maxv) for _ in range(n)]
lines = [str(n), " ".join(map(str, a)), str(q)]
for _ in range(q):
    if mode == "self":
        i = rng.randint(1, n)
        j = i
    elif mode == "ends":
        i, j = (1, n) if rng.random() < 0.5 else (n, 1)
    else:
        i = rng.randint(1, n)
        j = i if rng.random() < 0.1 else rng.randint(1, n)
    lines.append(f"{i} {j}")
print("\n".join(lines))
