# Args: seed lo hi [mode]. Prints "a b c" with every number in lo..hi (lo and hi may be negative).
# Modes: range (default), first / second / third (the largest value is at that place, with no tie),
# ties (at least 2 of the 3 are equal), edges (every number is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
while True:
    if mode == "edges":
        v = [rng.choice([lo, hi]) for _ in range(3)]
    else:
        v = [rng.randint(lo, hi) for _ in range(3)]
        if mode == "ties":
            i, j = rng.sample(range(3), 2)
            v[j] = v[i]
        elif mode in ("first", "second", "third"):
            v.sort()
            if v[2] == v[1]:
                continue
            top = v.pop()
            rng.shuffle(v)
            v.insert(["first", "second", "third"].index(mode), top)
    break
print(*v)
