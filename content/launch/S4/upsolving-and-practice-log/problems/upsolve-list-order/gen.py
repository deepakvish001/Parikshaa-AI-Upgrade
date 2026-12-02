# Args: seed t maxn mode [fixed]. Prints one test: "t", then t contests, each as 3 lines:
# "n", the n difficulties of problems A, B, C, ..., and a string of n characters 1 (solved) or 0.
# Every contest has n chosen uniformly in 1..maxn (maxn ≤ 26), or n = maxn when the 5th arg is "fixed". Difficulties are in 800..3500.
# Modes (applied to every contest; "mix" picks 1 of the others for each contest):
#   random     - difficulties random multiples of 100, each problem solved with chance 1/2
#   any        - difficulties any integer in 800..3500, each problem solved with chance 1/2
#   contest    - difficulties non-decreasing from A, like a real contest; the solved ones are mostly early
#   none       - nothing solved: the answer is the 2 easiest problems
#   all        - everything solved: the answer is none
#   tiehard    - some unsolved problems have exactly the hardest solved difficulty
#   lastnothard- the last solved letter is easier than the hardest solved problem
#   ties       - difficulties from only 2 or 3 values, so many ties broken by letter
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxn = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
fixed = len(args) > 4 and args[4] == "fixed"
rng = random.Random(seed)
MODES = ["random", "any", "contest", "none", "all", "tiehard", "lastnothard", "ties"]


def contest(m):
    n = maxn if fixed else rng.randint(1, maxn)
    if m == "any":
        d = [rng.randint(800, 3500) for _ in range(n)]
    elif m == "contest":
        d = sorted(rng.randrange(800, 3501, 100) for _ in range(n))
    elif m == "ties":
        vals = rng.sample(range(800, 3501, 100), rng.randint(2, 3))
        d = [rng.choice(vals) for _ in range(n)]
    else:
        d = [rng.randrange(800, 3501, 100) for _ in range(n)]
    if m == "none":
        s = [0] * n
    elif m == "all":
        s = [1] * n
    elif m == "contest":
        cut = rng.randint(0, n)
        s = [1 if i < cut else 0 for i in range(n)]
        if n >= 2 and rng.random() < 0.5:
            a, b = rng.sample(range(n), 2)
            s[a], s[b] = s[b], s[a]
    else:
        s = [rng.randint(0, 1) for _ in range(n)]
    if m == "tiehard" and n >= 2:
        h = rng.randrange(n)
        s[h] = 1
        hard = max(d[i] for i in range(n) if s[i] == 1)
        for i in range(n):
            if s[i] == 0 and rng.random() < 0.5:
                d[i] = hard
    if m == "lastnothard" and n >= 3:
        # the hardest solved problem is an early letter, a later solved letter is easier,
        # and several unsolved problems sit between those 2 difficulties
        d = [rng.randrange(800, 3501, 100) for _ in range(n)]
        s = [0] * n
        i = rng.randrange(n - 1)
        j = rng.randrange(i + 1, n)
        d[i] = 3500
        d[j] = rng.randrange(800, 2001, 100)
        s[i] = s[j] = 1
        for k in range(n):
            if k not in (i, j) and rng.random() < 0.3:
                s[k] = 1
    return n, d, s


print(t)
out = []
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n, d, s = contest(m)
    out.append(str(n))
    out.append(" ".join(map(str, d)))
    out.append("".join(map(str, s)))
print("\n".join(out))
