# Args: seed t nlo nhi vhi mode. Prints one test: t cases, n in nlo..nhi, values in 1..vhi.
# Modes:
#   random  k is the sum of a random set of notes (an answer exists) or, 1 time in 4, any number
#   none    every value is even and k is odd: no answer, the search visits all 2^n leaves
#   last    every value is even except the last one, which is odd, and k is that last value:
#           the only answer is the last note alone, the second-to-last leaf of the search
#   many    small values (1..vhi with vhi small), k in the middle: many answers, so the first
#           one, the last one and the skip-first one are all different
#   all     k is the sum of every note: the answer is all the indices
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi, vhi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = rng.randint(nlo, nhi)
    if mode == "none":
        a = [2 * rng.randint(1, max(1, vhi // 2)) for _ in range(n)]
        k = 2 * rng.randint(0, sum(a) // 2) + 1
        k = min(k, 2 * 10**7 - 1)
    elif mode == "last":
        a = [2 * rng.randint(1, max(1, vhi // 2)) for _ in range(n - 1)]
        a.append(2 * rng.randint(0, max(0, (vhi - 1) // 2)) + 1)
        k = a[-1]
    elif mode == "many":
        a = [rng.randint(1, vhi) for _ in range(n)]
        k = max(1, sum(a) // 2 + rng.randint(-2, 2))
    elif mode == "all":
        a = [rng.randint(1, vhi) for _ in range(n)]
        k = sum(a)
    else:
        a = [rng.randint(1, vhi) for _ in range(n)]
        if rng.random() < 0.25:
            k = rng.randint(1, max(1, sum(a)))
        else:
            pick = [x for x in a if rng.random() < 0.5]
            k = sum(pick) if pick else rng.choice(a)
    lines.append(f"{n} {k}")
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
