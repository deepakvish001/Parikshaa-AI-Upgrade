# Args: seed q mode. At most 40000 pieces in all (a box is cut short if needed). Prints one test: "q", then for each box a line "k" and k lines "r c".
# Modes:
#   small - 1 to 4 pieces per box, sides 1..7 (the brute checks these)
#   random - 1 to 4 pieces per box, sides anywhere in 1..10^9
#   big   - 4 pieces per box, sides in 10^9 - 1000 .. 10^9 (areas near 10^18)
#   thin  - 1 to 8 strips per box, 1 x c or r x 1 with the long side up to 10^9
#   ones  - 1 to 20 pieces per box, all 1 x 1: every answer is 0 0
#   many  - 40000 / q pieces per box, sides up to 10^6
#   edge  - sides from {1, 2, 46340, 46341, 65536, 10^9}, 1 to 4 pieces per box
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
V = 10**9
lines = [str(q)]
left = 40000  # pieces still allowed; every later box keeps at least 1
for b in range(q):
    if mode == "small":
        pieces = [(rng.randint(1, 7), rng.randint(1, 7)) for _ in range(rng.randint(1, 4))]
    elif mode == "big":
        pieces = [(rng.randint(V - 1000, V), rng.randint(V - 1000, V)) for _ in range(4)]
    elif mode == "thin":
        pieces = []
        for _ in range(rng.randint(1, 8)):
            x = rng.randint(1, V)
            pieces.append((1, x) if rng.random() < 0.5 else (x, 1))
    elif mode == "ones":
        pieces = [(1, 1)] * rng.randint(1, 20)
    elif mode == "many":
        pieces = [(rng.randint(1, 10**6), rng.randint(1, 10**6)) for _ in range(40000 // q)]
    elif mode == "edge":
        vals = [1, 2, 46340, 46341, 65536, V]
        pieces = [(rng.choice(vals), rng.choice(vals)) for _ in range(rng.randint(1, 4))]
    else:
        pieces = [(rng.randint(1, V), rng.randint(1, V)) for _ in range(rng.randint(1, 4))]
    pieces = pieces[: left - (q - 1 - b)]
    left -= len(pieces)
    lines.append(str(len(pieces)))
    lines.extend(f"{r} {c}" for r, c in pieces)
print("\n".join(lines))
