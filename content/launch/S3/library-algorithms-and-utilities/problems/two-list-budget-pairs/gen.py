# Args: seed n m q mode [k]. Prints one test: "n m q", the n venue costs, the m caterer costs
# and the q budgets.
# Modes:
#   random - costs from 1..k (default 2*10^9); budgets are a mix of exact pair sums, random
#            values, 1 below the smallest sum and 4*10^9
#   small  - costs from 1..k (default 999), so a large test stays under 1 MiB; with big n and m
#            the counts pass 2^31, which breaks an int counter
#   grid   - costs are multiples of 1 step from k values (default 5): many copies and many sums
#            equal to a budget, which breaks lower_bound and Arrays.binarySearch
#   big    - costs within k of 2*10^9 (default 10^6) and budgets near 4*10^9: a + b does not fit
#            in a 32-bit int
#   full   - like small, but every budget is at least the largest sum: the answer is n * m
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
k = int(args[5]) if len(args) > 5 else None
rng = random.Random(seed)
TOP, TMAX = 2 * 10**9, 4 * 10**9

if mode in ("small", "full"):
    pick = lambda: rng.randint(1, k or 999)
elif mode == "grid":
    step = rng.randint(1, 4 * 10**8 // (k or 5))
    pick = lambda: step * rng.randint(1, k or 5)
elif mode == "big":
    pick = lambda: TOP - rng.randint(0, k or 10**6)
else:
    pick = lambda: rng.randint(1, k or TOP)

A = [pick() for _ in range(n)]
B = [pick() for _ in range(m)]
lo, hi = min(A) + min(B), max(A) + max(B)
budgets = []
for i in range(q):
    if mode == "full":
        t = rng.randint(hi, TMAX)
    else:
        r = rng.random()
        if i == 0 or r < 0.5:
            t = rng.choice(A) + rng.choice(B)
        elif r < 0.8:
            t = rng.randint(lo, hi)
        elif r < 0.9:
            t = lo - 1 if lo > 1 else 1
        else:
            t = TMAX
    budgets.append(min(max(t, 1), TMAX))
print(n, m, q)
print(" ".join(map(str, A)))
print(" ".join(map(str, B)))
print(" ".join(map(str, budgets)))
