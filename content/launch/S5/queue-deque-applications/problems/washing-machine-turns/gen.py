# Args: seed n smax pmax [mode]. Prints one test: n students, a slot of s minutes, and their minutes p.
# Modes: random (default), multiple (every p is a multiple of s: exact last turns),
#        distinct (each student needs a different number of turns: one finishes per round),
#        equal (everyone needs the same), short (s is at least every p: one round),
#        anti (s small and p huge: billions of turns for a turn-by-turn simulation).
# More modes: twolevel (one 1-minute job, the rest huge, s at most 3), bigmultiple (large exact
# multiples of s, many equal).
import random
import sys

args = sys.stdin.readline().split()
seed, n, smax, pmax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
s = rng.randint(1, smax)
if mode == "multiple":
    p = [s * rng.randint(1, max(1, pmax // s)) for _ in range(n)]
elif mode == "distinct":
    turns = rng.sample(range(1, max(n + 1, pmax // s + 1)), n) if pmax // s >= n else [rng.randint(1, max(1, pmax // s)) for _ in range(n)]
    p = [min(pmax, (r - 1) * s + rng.randint(1, s)) for r in turns]
elif mode == "equal":
    v = rng.randint(1, pmax)
    p = [v] * n
elif mode == "short":
    s = max(s, pmax)
    p = [rng.randint(1, pmax) for _ in range(n)]
elif mode == "anti":
    s = rng.randint(1, 3)
    p = [rng.randint(pmax // 2, pmax) for _ in range(n)]
else:
    p = [rng.randint(1, pmax) for _ in range(n)]
if mode == "twolevel":
    # one tiny job blocks any jump in round 1; a solution that jumps only once then plays every turn
    s = rng.randint(1, 3)
    p = [rng.randint(pmax // 2, pmax) for _ in range(n)]
    p[0] = 1
if mode == "bigmultiple":
    # huge exact multiples of s in a few levels: full last turns, many leave in the same round
    s = rng.randint(1000, 5000)
    levels = [s * rng.randint(1, pmax // s) for _ in range(5)]
    p = [rng.choice(levels) for _ in range(n)]
p = [max(1, min(10**9, x)) for x in p]
s = max(1, min(10**9, s))
print(n, s)
print(" ".join(map(str, p)))
