# Args: seed t mode. Prints one test: t, then t lines "x y c".
# Modes:
#   small - x, y from 0 to 8, c from 2 to 8 (the brute checks it)
#   mix   - x, y up to 10^9, c up to 10^9
#   oddc  - c odd and many big packets: the big-packet bound decides
#   evenc - c even: the space bound always decides
#   tight - c is 2 or 3, x and y up to 10^9
#   big   - x and y close to 10^9 (x + 2y passes 2^31)
#   bigc  - c close to 10^9, smaller x and y: often 1 or 2 cartons
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
L = 10 ** 9


def one():
    if mode == "small":
        x, y = rng.randint(0, 8), rng.randint(0, 8)
        c = rng.randint(2, 8)
    elif mode == "oddc":
        c = 2 * rng.choice([rng.randint(1, 10), rng.randint(1, L // 2 - 1)]) + 1
        y = rng.randint(1, L)
        x = rng.randint(0, max(0, y // max(1, c // 2)))
    elif mode == "evenc":
        c = 2 * rng.randint(1, L // 2)
        x, y = rng.randint(0, L), rng.randint(0, L)
    elif mode == "tight":
        c = rng.choice([2, 3])
        x, y = rng.randint(0, L), rng.randint(0, L)
    elif mode == "big":
        c = rng.randint(2, 20)
        x, y = rng.randint(L - 1000, L), rng.randint(L - 1000, L)
    elif mode == "bigc":
        c = rng.randint(L - 1000, L)
        x, y = rng.randint(0, L), rng.randint(0, L // 2)
    else:
        c = rng.choice([rng.randint(2, 20), rng.randint(2, L)])
        x, y = rng.randint(0, L), rng.randint(0, L)
    if x + y == 0:
        x = 1
    return f"{x} {y} {c}"


print(str(t) + "\n" + "\n".join(one() for _ in range(t)))
