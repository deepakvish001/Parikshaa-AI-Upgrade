# Args: seed n q [mode]. Prints one test: a word of length n, then q queries.
# Modes: mixed (default: most inside 1..n, some just outside, some huge), inside (all inside 1..n),
#        ends (only 1, n, n + 1 and 10^9), big (uniform in 1..10^9).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = map(int, args[:3])
mode = args[3] if len(args) > 3 else "mixed"
rng = random.Random(seed)
LETTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
s = "".join(rng.choice(LETTERS) for _ in range(n))
qs = []
for _ in range(q):
    r = rng.random()
    if mode == "inside":
        x = rng.randint(1, n)
    elif mode == "ends":
        x = rng.choice([1, n, n + 1, 10**9])
    elif mode == "big":
        x = rng.randint(1, 10**9)
    else:
        if r < 0.6:
            x = rng.randint(1, n)
        elif r < 0.75:
            x = rng.choice([1, n, n + 1])
        elif r < 0.9:
            x = rng.randint(n + 1, n + 10)
        else:
            x = rng.randint(1, 10**9)
    qs.append(min(x, 10**9))
print(s)
print(q)
print(" ".join(map(str, qs)))
