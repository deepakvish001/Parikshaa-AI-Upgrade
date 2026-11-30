# Args: seed lo hi [mode]. Prints "a b c", each side in lo..hi.
# Modes: range (default), yes (makes a triangle), no (does not), flat (one side equals the sum of the others),
# edges (each side at lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)


def good(a, b, c):
    return a + b > c and a + c > b and b + c > a


while True:
    if mode == "edges":
        s = [rng.choice([lo, hi]) for _ in range(3)]
    elif mode == "flat":
        x = rng.randint(lo, max(lo, hi // 2))
        y = rng.randint(lo, max(lo, hi - x))
        s = [x, y, x + y]
        rng.shuffle(s)
        if not lo <= x + y <= hi:
            continue
    else:
        s = [rng.randint(lo, hi) for _ in range(3)]
        if mode == "yes" and not good(*s):
            continue
        if mode == "no" and good(*s):
            continue
    break
print(*s)
