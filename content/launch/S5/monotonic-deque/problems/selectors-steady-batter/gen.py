# Args: seed n k [mode]. Prints one test. k = 0 means a random k in 1..n.
# Modes: random (scores 0..400), ties (scores from a few values, so many stretches share the best floor),
#        rise (scores go up: the match just before a window is lower than all of it),
#        fall (scores go down), valley (one low match in the middle of high ones),
#        plateau (long runs of equal scores), low (scores 0..5).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)
if mode == "ties":
    vals = rng.sample(range(0, 401), 4)
    s = [rng.choice(vals) for _ in range(n)]
elif mode == "rise":
    s = sorted(rng.randint(0, 400) for _ in range(n))
elif mode == "fall":
    s = sorted((rng.randint(0, 400) for _ in range(n)), reverse=True)
elif mode == "valley":
    s = [rng.randint(300, 400) for _ in range(n)]
    for _ in range(max(1, n // max(1, 3 * k))):
        s[rng.randrange(n)] = rng.randint(0, 50)
elif mode == "plateau":
    s = []
    while len(s) < n:
        s += [rng.randint(0, 400)] * rng.randint(1, max(1, 2 * k))
    s = s[:n]
elif mode == "low":
    s = [rng.randint(0, 5) for _ in range(n)]
else:
    s = [rng.randint(0, 400) for _ in range(n)]
print(n, k)
print(" ".join(map(str, s)))
