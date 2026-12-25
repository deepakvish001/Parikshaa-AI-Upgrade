# Args: seed n m maxv mode. Prints one test: "n m", the needs r, the pays p, the strengths s.
# Modes:
#   random  any values
#   trap    easy chores pay a lot, hard chores pay a little (strongest-first and best-fit both fail)
#   weak    many helpers too weak for anything
#   rich    pays near the top of the range (the total passes 2^31)
#   tie     few different needs and pays (many ties)
#   exact   the strengths are the needs in another order (n = m), all different: every student is
#           exactly strong enough for one chore, so "<" instead of "<=" loses pay
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "trap":
    r = [rng.randint(1, maxv) for _ in range(n)]
    p = [max(1, maxv - x + rng.randint(0, max(1, maxv // 20))) for x in r]
    p = [min(maxv, v) for v in p]
    s = [rng.randint(1, maxv) for _ in range(m)]
elif mode == "weak":
    r = [rng.randint(maxv // 2, maxv) for _ in range(n)]
    p = [rng.randint(1, maxv) for _ in range(n)]
    s = [rng.randint(1, maxv) for _ in range(m)]
elif mode == "rich":
    r = [rng.randint(1, maxv) for _ in range(n)]
    p = [rng.randint(maxv - maxv // 10, maxv) for _ in range(n)]
    s = [rng.randint(maxv // 2, maxv) for _ in range(m)]
elif mode == "tie":
    r = [rng.choice([1, maxv // 2, maxv]) for _ in range(n)]
    p = [rng.choice([1, 2, maxv]) for _ in range(n)]
    s = [rng.choice([1, maxv // 2, maxv]) for _ in range(m)]
elif mode == "exact":
    r = rng.sample(range(1, maxv + 1), n)
    p = [rng.randint(1, maxv) for _ in range(n)]
    s = [r[i % n] for i in range(m)]
    rng.shuffle(s)
else:
    r = [rng.randint(1, maxv) for _ in range(n)]
    p = [rng.randint(1, maxv) for _ in range(n)]
    s = [rng.randint(1, maxv) for _ in range(m)]
r = [max(1, x) for x in r]
s = [max(1, x) for x in s]
print(n, m)
print(" ".join(map(str, r)))
print(" ".join(map(str, p)))
print(" ".join(map(str, s)))
