# Args: seed n m [mode]. Prints one test.
# Modes: random (default), one (every vote for candidate m), last (candidate m gets many votes),
#        few (only a few candidates get any vote, the rest get 0).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "one":
    c = m
    votes = [c] * n
elif mode == "last":
    votes = [m if rng.random() < 0.5 else rng.randint(1, m) for _ in range(n)]
elif mode == "few":
    pool = [rng.randint(1, m) for _ in range(3)] + [m]
    votes = [rng.choice(pool) for _ in range(n)]
else:
    votes = [rng.randint(1, m) for _ in range(n)]
    votes[rng.randrange(n)] = m
print(n, m)
print(" ".join(map(str, votes)))
