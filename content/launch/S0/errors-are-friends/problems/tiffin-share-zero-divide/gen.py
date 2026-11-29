# Args: seed pmin pmax amin amax [tmode]. Prints total, people and absent; total is a multiple of people.
# tmode: any (default), small (share at most 50), max (total as big as allowed), min (share is 1).
import random
import sys

args = sys.stdin.readline().split()
seed, pmin, pmax, amin, amax = (int(x) for x in args[:5])
tmode = args[5] if len(args) > 5 else "any"
rng = random.Random(seed)
people = rng.randint(pmin, pmax)
absent = rng.randint(amin, amax)
kmax = 100000 // people
if tmode == "max":
    k = kmax
elif tmode == "min":
    k = 1
elif tmode == "small":
    k = rng.randint(1, min(kmax, 50))
else:
    k = rng.randint(1, kmax)
print(k * people, people, absent)
