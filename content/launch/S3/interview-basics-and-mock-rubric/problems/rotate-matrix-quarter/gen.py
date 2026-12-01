# Args: seed n m q mode. Prints one test: "n m q", n rows of m tile labels (0-9, A-Z),
# then 1 line of q commands (R = quarter turn clockwise, L = anticlockwise).
# Modes:
#   random   - any labels, any commands
#   left     - mostly L: the net turn R - L is negative
#   right    - mostly R
#   balanced - as many L as R in a shuffled order: the net turn is 0 (1 when q is odd)
#   two      - net turn 2, a half turn (3 when q is odd)
#   digits   - labels are digits only, commands random
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q = (int(x) for x in args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
ABC = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
labels = "0123456789" if mode == "digits" else ABC
rows = ["".join(rng.choice(labels) for _ in range(m)) for _ in range(n)]
if mode == "left":
    cmds = ["L" if rng.random() < 0.8 else "R" for _ in range(q)]
elif mode == "right":
    cmds = ["R" if rng.random() < 0.8 else "L" for _ in range(q)]
elif mode in ("balanced", "two"):
    extra = 2 if mode == "two" else 0
    half = (q - extra) // 2
    cmds = ["L"] * half + ["R"] * (q - half)
    rng.shuffle(cmds)
else:
    cmds = [rng.choice("LR") for _ in range(q)]
print(n, m, q)
print("\n".join(rows))
print("".join(cmds))
