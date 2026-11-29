# Args: seed n [mode]. Prints one test: one line of n ball tokens.
# Modes: random (default, few wickets), extras (many wd, nb and nbK), allout (wickets often, so the side is
#        all out early and many tokens follow), nowicket (no W at all), exactover (no W, and the number of
#        legal balls is a multiple of 6), bignb (mostly nb4 and nb6).
import random
import sys

args = sys.stdin.readline().split()
seed, n = map(int, args[:2])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
runs = ["0"] * 30 + ["1"] * 25 + ["2"] * 8 + ["3"] * 2 + ["4"] * 10 + ["5"] * 1 + ["6"] * 4
extras = ["wd"] * 3 + ["nb"] * 2 + ["nb1", "nb2", "nb3", "nb4", "nb5", "nb6"]


def one():
    r = rng.random()
    if mode == "bignb":
        return rng.choice(["nb4", "nb6", "nb4", "nb6", "nb", "1", "W"])
    if mode == "extras":
        return rng.choice(extras) if r < 0.5 else ("W" if r < 0.52 else rng.choice(runs))
    if mode == "allout":
        return "W" if r < 0.25 else rng.choice(extras) if r < 0.35 else rng.choice(runs)
    if mode in ("nowicket", "exactover"):
        return rng.choice(extras) if r < 0.1 else rng.choice(runs)
    return "W" if r < 0.0004 else rng.choice(extras) if r < 0.08 else rng.choice(runs)


toks = [one() for _ in range(n)]
if mode == "exactover":
    legal = sum(1 for x in toks if x in "0123456")
    k = len(toks) - 1
    while legal % 6 != 0:
        # turn the last legal balls into wides until the count is a multiple of 6
        while toks[k] not in "0123456":
            k -= 1
        toks[k] = "wd"
        legal -= 1
print(" ".join(toks))
