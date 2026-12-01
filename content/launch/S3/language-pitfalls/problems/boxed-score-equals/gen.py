# Args: seed n mode. Prints one test: n, then n lines "name points" for server A, then n for server B.
# Server B is a copy of server A with some ranks changed, so many ranks agree.
# Modes:
#   small  - names from 4 short names, points from 0 to 200 (around the Integer cache edge 127)
#   random - names from 60 names, points from 0 to 10^6; about 1 rank in 3 changes its name or points
#   big    - like random, but every value is at least 128 (outside the Integer cache)
#   low    - like random, but every value is from 0 to 127 (inside the cache: only the names decide)
#   same   - server B is an exact copy of server A
#   diff   - every rank differs in both name and points
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
BASE = ["asha", "ravi", "meera", "dev", "kabir", "zoya", "om", "ira", "neel", "tara", "arjun", "fatima",
        "rohan", "sana", "vikram", "priya", "imran", "lakshmi", "harsh", "nisha", "gopal", "anjali"]
pool = BASE + ["".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(rng.randint(1, 10)))
               for _ in range(60 - len(BASE))]
if mode == "small":
    pool = ["asha", "ravi", "om", "zoya"]
lo, hi = {"small": (0, 200), "big": (128, 10**6), "low": (0, 127)}.get(mode, (0, 10**6))


def pts():
    return rng.randint(lo, hi)


a = [(rng.choice(pool), pts()) for _ in range(n)]
b = []
for name, p in a:
    if mode == "same":
        b.append((name, p))
    elif mode == "diff":
        nb = rng.choice([x for x in pool if x != name])
        pb = pts()
        while pb == p:
            pb = pts()
        b.append((nb, pb))
    else:
        nb, pb = name, p
        if rng.random() < 0.35:
            nb = rng.choice(pool)
        if rng.random() < 0.35:
            pb = pts()
        b.append((nb, pb))
lines = [str(n)] + [f"{s} {p}" for s, p in a] + [f"{s} {p}" for s, p in b]
print("\n".join(lines))
