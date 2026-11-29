# Args: seed s q xhi [mode]. Prints one test. Book numbers are 1..xhi.
# Modes: random (default; add 50%, take 30%, count 20%), emptytakes (mostly takes, so many shelves are empty),
#        stacky (only a few shelves, piles grow tall, then many takes), spread (every query on a new shelf if possible).
import random
import sys

args = sys.stdin.readline().split()
seed, s, q, xhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [f"{s} {q}"]
few = [rng.randint(1, s) for _ in range(min(s, 4))]
prints = 0
for k in range(q):
    p = rng.random()
    if mode == "emptytakes":
        kind = "add" if p < 0.2 else ("take" if p < 0.8 else "count")
    elif mode == "stacky":
        kind = "add" if p < (0.75 if k < q // 2 else 0.2) else ("take" if p < 0.9 else "count")
    else:
        kind = "add" if p < 0.5 else ("take" if p < 0.8 else "count")
    if mode == "stacky":
        i = rng.choice(few)
    elif mode == "spread":
        i = k % s + 1
    else:
        i = rng.randint(1, s)
    if k == q - 1 and prints == 0:
        kind = "count"
    if kind == "add":
        lines.append(f"add {i} {rng.randint(1, xhi)}")
    else:
        prints += 1
        lines.append(f"{kind} {i}")
print("\n".join(lines))
