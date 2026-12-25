# Args: seed n vmax vmode kmode a. Prints one test: "n k", then the n coil lengths L[1..n].
# Size note: the stated limits are n <= 10^5 and L[i] <= 10^9, but 10^5 lengths of 10 digits are
# about 1.1 MB, over the 900 KB input cap. So the tests with n = 10^5 use lengths up to 10^6
# (7 digits), and the tests with lengths near 10^9 stop at n = 7 * 10^4.
# vmode (the coil lengths, each in 1..vmax):
#   rand   - uniform in 1..vmax
#   same   - every coil is vmax
#   high   - uniform in vmax/2..vmax
#   spread - most coils are short (1..vmax/1000), a few are long (near vmax)
#   tiny   - uniform in 1..9
#   mult   - every coil is a whole multiple of a (a up to vmax): with kmode sum-of-multiples nothing is left over
# kmode (how many pieces Gopal needs):
#   ans  - k = the number of pieces of length a: the answer is at least a
#   rand - k uniform in 1..sum(L)
#   sum  - k = sum(L): only 1 cm pieces work, the answer is 1
#   over - k = sum(L) + 1 + random, at most 10^14: no length works, the answer is 0
#   one  - k = 1: the answer is the longest coil
#   max  - k = 10^14
#   over1 - k = sum(L) + 1: impossible by exactly 1 piece, the answer is 0
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "rand"
kmode = args[4] if len(args) > 4 else "rand"
a = int(args[5]) if len(args) > 5 else 1
rng = random.Random(seed)
KMAX = 10**14

if vmode == "rand":
    L = [rng.randint(1, vmax) for _ in range(n)]
elif vmode == "same":
    L = [vmax] * n
elif vmode == "high":
    L = [rng.randint(max(1, vmax // 2), vmax) for _ in range(n)]
elif vmode == "spread":
    L = [rng.randint(max(1, vmax - vmax // 10), vmax) if rng.random() < 0.02 else rng.randint(1, max(1, vmax // 1000)) for _ in range(n)]
elif vmode == "mult":
    L = [a * rng.randint(1, max(1, vmax // a)) for _ in range(n)]
elif vmode == "tiny":
    L = [rng.randint(1, 9) for _ in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)

total = sum(L)
if kmode == "ans":
    k = max(1, sum(x // a for x in L))
elif kmode == "rand":
    k = rng.randint(1, total)
elif kmode == "sum":
    k = total
elif kmode == "over":
    k = min(KMAX, total + 1 + rng.randint(0, 1000))
elif kmode == "one":
    k = 1
elif kmode == "over1":
    k = min(KMAX, total + 1)
elif kmode == "max":
    k = KMAX
else:
    raise SystemExit("unknown kmode " + kmode)
k = min(k, KMAX)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, L)) + "\n")
