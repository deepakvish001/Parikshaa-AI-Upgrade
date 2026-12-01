# Args: seed n q [mode]. Prints one test: a board of n slots and q commands.
# Modes: random (default), full (mostly adds, so the board overwrites a lot), drain (many drops, the board is
#        often empty), bigk (G asks for k up to 10^9), edgek (G asks for k = count, count + 1 and 1).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
weights = {"random": (6, 2, 2), "full": (8, 1, 3), "drain": (4, 5, 2), "bigk": (5, 2, 3), "edgek": (5, 2, 4)}[mode]
lines = [f"{n} {q}"]
count = 0
for _ in range(q):
    r = rng.random() * sum(weights)
    if r < weights[0]:
        lines.append(f"A {rng.randint(10000, 99999)}")
        count = min(n, count + 1)
    elif r < weights[0] + weights[1]:
        lines.append("D")
        count = max(0, count - 1)
    else:
        if mode == "bigk" and rng.random() < 0.4:
            k = rng.randint(1, 10**9)
        elif mode == "edgek":
            k = rng.choice([count, count + 1, 1, max(1, count - 1)])
            k = max(1, k)
        else:
            k = rng.randint(1, count + 2)
        lines.append(f"G {k}")
print("\n".join(lines))
