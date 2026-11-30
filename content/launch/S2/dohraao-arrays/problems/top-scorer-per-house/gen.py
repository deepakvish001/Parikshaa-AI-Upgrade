# Args: seed n h pmax [mode]. Prints one test.
# Modes: random (default), ties (points only 0..3 steps of pmax, so many ties),
#        empty (students come from only about a third of the houses, the rest print NONE),
#        one (everyone is in one house), zero (every student has 0 points).
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n, h, pmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def make_name():
    size = rng.randint(1, 10)
    return rng.choice(string.ascii_uppercase) + "".join(rng.choice(string.ascii_lowercase) for _ in range(size - 1))


houses = list(range(1, h + 1))
if mode == "empty":
    rng.shuffle(houses)
    houses = houses[:max(1, h // 3)]
elif mode == "one":
    houses = [rng.randint(1, h)]
lines = [f"{n} {h}"]
for _ in range(n):
    if mode == "ties":
        pts = rng.choice([0, pmax // 3, (2 * pmax) // 3, pmax])
    elif mode == "zero":
        pts = 0
    else:
        pts = rng.randint(0, pmax)
    lines.append(f"{make_name()} {rng.choice(houses)} {pts}")
print("\n".join(lines))
