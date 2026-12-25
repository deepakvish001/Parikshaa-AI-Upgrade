# Args: seed n amax amode kmode v. Prints one test: "n k", then the n box sizes a[1..n].
# Size note: the stated limits are n <= 10^5 and a[i] <= 10^9, but 10^5 sizes of 10 digits are
# about 1.1 MB, over the 900 KB input cap. So the tests with n = 10^5 use sizes up to 10^6
# (7 digits), and the tests with sizes near 10^9 stop at n = 7 * 10^4.
# amode (the pieces in each box, each in 1..amax):
#   rand   - uniform in 1..amax
#   same   - every box has amax
#   high   - uniform in amax/2..amax
#   spread - most boxes are small (1..amax/1000), about 1 in 50 is big (near amax)
#   ones   - every box has 1 piece (no box can be split)
# kmode (how many splits Mohan may make):
#   abs   - k = v
#   ans   - k = the splits needed for largest box v: the answer is at most v
#   all   - k = sum of (a[i] - 1): every box can go down to 1 piece, the answer is 1
#   zero  - k = 0: the answer is the biggest box
#   mult   - every box is v * t with t random in 3..amax/v: with kmode ans the answer is exactly v
#            (halving the biggest box again and again fails)
# kmode short: k = 1 less than the splits needed for largest box v (the answer is above v)
import random
import sys

args = sys.stdin.readline().split()
seed, n, amax = int(args[0]), int(args[1]), int(args[2])
amode = args[3] if len(args) > 3 else "rand"
kmode = args[4] if len(args) > 4 else "abs"
v = int(args[5]) if len(args) > 5 else 0
rng = random.Random(seed)
KMAX = 10**14

if amode == "rand":
    a = [rng.randint(1, amax) for _ in range(n)]
elif amode == "same":
    a = [amax] * n
elif amode == "high":
    a = [rng.randint(max(1, amax // 2), amax) for _ in range(n)]
elif amode == "spread":
    a = [rng.randint(max(1, amax - amax // 10), amax) if rng.random() < 0.02 else rng.randint(1, max(1, amax // 1000)) for _ in range(n)]
elif amode == "ones":
    a = [1] * n
elif amode == "mult":
    a = [v * rng.randint(3, max(3, amax // v)) for _ in range(n)]
else:
    raise SystemExit("unknown amode " + amode)

if kmode == "abs":
    k = v
elif kmode == "ans":
    k = sum((x - 1) // v for x in a)
elif kmode == "short":
    k = max(0, sum((x - 1) // v for x in a) - 1)
elif kmode == "all":
    k = sum(x - 1 for x in a)
elif kmode == "zero":
    k = 0
else:
    raise SystemExit("unknown kmode " + kmode)
k = min(k, KMAX)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, a)) + "\n")
