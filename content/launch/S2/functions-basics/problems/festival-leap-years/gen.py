# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), four (multiples of 4), century (multiples of 100),
#        mix (an even mix of: multiple of 400, other century, other multiple of 4, not a multiple of 4).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def multiple(step):
    return step * rng.randint((lo + step - 1) // step, hi // step)


lines = [str(t)]
for _ in range(t):
    while True:
        if mode == "four":
            y = multiple(4)
        elif mode == "century":
            y = multiple(100)
        elif mode == "mix":
            kind = rng.randint(0, 3)
            if kind == 0:
                y = multiple(400)
            elif kind == 1:
                y = multiple(100)
                if y % 400 == 0:
                    continue
            elif kind == 2:
                y = multiple(4)
                if y % 100 == 0:
                    continue
            else:
                y = rng.randint(lo, hi)
                if y % 4 == 0:
                    continue
        else:
            y = rng.randint(lo, hi)
        if lo <= y <= hi:
            break
    lines.append(str(y))
print("\n".join(lines))
