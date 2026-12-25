# Args: seed n m kmode. Prints one test: "n m k". Every test is 1 short line.
# n, m: the chart size as given (keep min(n, m) <= 10^5).
# kmode:
#   gend  - k = number of cells at most some cell's value v (the last copy of v): answer v
#   gnext - k = that number + 1: the next value that is really in the chart
#   rand  - k uniform in 1..n*m
#   first - k = 1 (the answer is 1)
#   last  - k = n*m (the answer is n*m, the largest cell)
#   half  - k = n*m // 2 (rounded up to at least 1)
#   small - k uniform in 1..min(n*m, 1000)
#   late  - k in the last 1% of the cells
#   big   - k uniform in 2^31..n*m (needs n*m > 2^31): breaks a 32-bit k or count
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
kmode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)
total = n * m
if kmode == "rand":
    k = rng.randint(1, total)
elif kmode == "first":
    k = 1
elif kmode == "last":
    k = total
elif kmode == "half":
    k = max(1, total // 2)
elif kmode == "small":
    k = rng.randint(1, min(total, 1000))
elif kmode in ("gend", "gnext"):
    a, b = min(n, m), max(n, m)
    v = rng.randint(1, a) * rng.randint(1, b)
    k = sum(min(b, v // i) for i in range(1, a + 1))
    if kmode == "gnext":
        k = min(total, k + 1)
elif kmode == "late":
    k = rng.randint(max(1, total - total // 100), total)
elif kmode == "big":
    k = rng.randint(2**31, total)
else:
    raise SystemExit("unknown kmode " + kmode)
sys.stdout.write(f"{n} {m} {k}\n")
