# Args: seed n m q vmax [mode]. Prints one test: an n x m grid with values 0..vmax and q queries.
# Modes: random (default), rows (only R queries), cols (only C queries),
#        heavy (every query walks the long side: R if m >= n, else C; aimed at recomputing),
#        edges (queries only on row/column 1 and the last row/column), big (every cell is vmax).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q, vmax = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
lines = [f"{n} {m}"]
for i in range(n):
    if mode == "big":
        row = [vmax] * m
    else:
        row = [rng.randint(0, vmax) for _ in range(m)]
    lines.append(" ".join(map(str, row)))
lines.append(str(q))
for _ in range(q):
    if mode == "rows":
        kind = "R"
    elif mode == "cols":
        kind = "C"
    elif mode == "heavy":
        kind = "R" if m >= n else "C"
    else:
        kind = rng.choice("RC")
    limit = n if kind == "R" else m
    if mode == "edges":
        idx = rng.choice([1, limit])
    else:
        idx = rng.randint(1, limit)
    lines.append(f"{kind} {idx}")
print("\n".join(lines))
