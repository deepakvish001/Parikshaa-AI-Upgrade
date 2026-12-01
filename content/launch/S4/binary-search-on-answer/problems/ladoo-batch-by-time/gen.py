# Args: seed n tmax tmode P. Prints one test: "n P", then the n batch times t[1..n].
# Size note: the stated limits are n <= 10^5 and t[i] <= 10^9, but 10^5 times of 10 digits are about
# 1.1 MB, over the 900 KB input cap. So the tests with n = 10^5 use times up to 10^6 (7 digits),
# and the tests with times near 10^9 stop at n = 7 * 10^4.
# tmode (the minutes per batch, each in 1..tmax):
#   rand    - uniform in 1..tmax
#   same    - every machine takes tmax
#   high    - uniform in tmax/2..tmax
#   ones    - every machine takes 1 minute
#   fastone - 1 machine takes 1 minute, the others are uniform in tmax/2..tmax
#   spread  - most machines are slow (near tmax), about 1 in 100 is fast (1..tmax/1000)
#   few     - only 3 different times, picked at random in 1..tmax
import random
import sys

args = sys.stdin.readline().split()
seed, n, tmax = int(args[0]), int(args[1]), int(args[2])
tmode = args[3] if len(args) > 3 else "rand"
P = int(args[4]) if len(args) > 4 else 10
rng = random.Random(seed)

if tmode == "rand":
    t = [rng.randint(1, tmax) for _ in range(n)]
elif tmode == "same":
    t = [tmax] * n
elif tmode == "high":
    t = [rng.randint(max(1, tmax // 2), tmax) for _ in range(n)]
elif tmode == "ones":
    t = [1] * n
elif tmode == "fastone":
    t = [rng.randint(max(1, tmax // 2), tmax) for _ in range(n)]
    t[rng.randrange(n)] = 1
elif tmode == "spread":
    t = [rng.randint(1, max(1, tmax // 1000)) if rng.random() < 0.01 else rng.randint(max(1, tmax - tmax // 10), tmax) for _ in range(n)]
elif tmode == "few":
    vals = [rng.randint(1, tmax) for _ in range(3)]
    t = [rng.choice(vals) for _ in range(n)]
else:
    raise SystemExit("unknown tmode " + tmode)

sys.stdout.write(f"{n} {P}\n" + " ".join(map(str, t)) + "\n")
