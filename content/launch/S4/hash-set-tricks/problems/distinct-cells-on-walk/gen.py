# Args: seed n mode. Prints one test: n, then the route s of n letters from U, D, L, R.
# n up to 2 * 10^5 letters is about 200 KB, well under the 900 KB cap.
# Modes:
#   random   - every letter uniform
#   straight - one letter repeated n times: every cell is new (answer n + 1)
#   pingpong - L R L R ...: only 2 cells
#   square   - R U L D repeated: only 4 cells
#   spiral   - an outward square spiral: every cell is new
#   snake    - columns of height 2000 walked up and down, 1 step right between them: every cell
#              is new, and cells like (0, 1000) and (1, 0) are both visited (a key x * 1000 + y collides)
#   drift    - random letters with a bias to the right and up, so the walk goes far and rarely returns
#   lazy     - random letters, but each step undoes the last one with chance 1/2: many revisits
#   overflow - R x 10737, then U x 156559, then random: (0, 0) and (10737, 156559) are both visited,
#              and (x + 200000) * 400001 + (y + 200000) computed in 32 bits is equal for these two
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
opp = {"U": "D", "D": "U", "L": "R", "R": "L"}

if mode == "straight":
    s = rng.choice("UDLR") * n
elif mode == "pingpong":
    s = ("LR" * n)[:n]
elif mode == "square":
    s = ("RULD" * n)[:n]
elif mode == "spiral":
    out, k, dirs, d = [], 1, "RULD", 0
    while len(out) < n:
        for _ in range(2):
            out += [dirs[d]] * k
            d = (d + 1) % 4
        k += 1
    s = "".join(out[:n])
elif mode == "snake":
    out, up = [], True
    while len(out) < n:
        out += ["U" if up else "D"] * 2000
        out.append("R")
        up = not up
    s = "".join(out[:n])
elif mode == "drift":
    s = "".join(rng.choice("UURRRDL") for _ in range(n))
elif mode == "lazy":
    out = [rng.choice("UDLR")]
    while len(out) < n:
        out.append(opp[out[-1]] if rng.random() < 0.5 else rng.choice("UDLR"))
    s = "".join(out)
elif mode == "overflow":
    s = "R" * 10737 + "U" * 156559
    s += "".join(rng.choice("UDLR") for _ in range(n - len(s)))
    s = s[:n]
else:
    s = "".join(rng.choice("UDLR") for _ in range(n))
print(n)
print(s)
