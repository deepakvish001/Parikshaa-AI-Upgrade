# Args: seed n mode. Prints one test: n, then the route s of n letters from U, D, L, R.
# n up to 2 * 10^5 letters is about 200 KB, well under the 900 KB cap.
# Modes:
#   random   - every letter uniform (a revisit comes after a few steps)
#   straight - one letter repeated: no revisit, the answer is -1
#   spiral   - an outward square spiral: no revisit, -1
#   snake    - columns of height 1000 walked up and down, 1 step right between them: no revisit, -1
#   lastback - R repeated n - 1 times, then L: the first revisit is the very last step
#   rect     - a rectangle R^a U^b L^a D^b whose last step lands on the start (0, 0), the only revisit
#   spiralin - an outward spiral for n - 1 steps, then 1 step toward the centre: a revisit at step n
#   lazy     - random letters, each step undoes the last one with chance 1/2
#   drift    - random letters biased right and up, so the first revisit can come late
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
opp = {"U": "D", "D": "U", "L": "R", "R": "L"}


def spiral(m):
    out, k, dirs, d = [], 1, "RULD", 0
    while len(out) < m:
        for _ in range(2):
            out += [dirs[d]] * k
            d = (d + 1) % 4
        k += 1
    return out[:m]


if mode == "straight":
    s = rng.choice("UDLR") * n
elif mode == "spiral":
    s = "".join(spiral(n))
elif mode == "snake":
    out, up = [], True
    while len(out) < n:
        out += ["U" if up else "D"] * 1000
        out.append("R")
        up = not up
    s = "".join(out[:n])
elif mode == "lastback":
    s = "R" * (n - 1) + "L"
elif mode == "rect":
    # n must be even and at least 4: a + b = n / 2 with a, b >= 1.
    half = n // 2
    a = rng.randint(1, half - 1)
    b = half - a
    s = "R" * a + "U" * b + "L" * a + "D" * b
elif mode == "spiralin":
    sp = spiral(n - 1)
    # After the spiral, step back along the last letter's opposite: that cell was visited.
    s = "".join(sp) + opp[sp[-1]]
elif mode == "lazy":
    out = [rng.choice("UDLR")]
    while len(out) < n:
        out.append(opp[out[-1]] if rng.random() < 0.5 else rng.choice("UDLR"))
    s = "".join(out)
elif mode == "drift":
    s = "".join(rng.choice("UUURRRRDL") for _ in range(n))
else:
    s = "".join(rng.choice("UDLR") for _ in range(n))
print(n)
print(s)
