# Args: seed n q mode [maxst]. Prints one test: n stops on one circle, then q rides.
# The circle is a random order of the stops 1..n, given as next links (stop 1 included).
# Stop codes are distinct numbers in 1..10^5.
# Modes:
#   random   - random circle, s and t in 1..maxst (default 10^9)
#   identity - the circle is 1, 2, ..., n in index order
#   reverse  - the circle is 1, n, n-1, ..., 2
#   wrap     - s and t near 10^9, so s * t passes 2^31 (and even 2^62 / 4) in every ride
#   laps     - s * t is often a multiple of n, so the shuttle ends where it started
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
maxst = int(args[4]) if len(args) > 4 else 10**9
rng = random.Random(seed)

if mode == "identity":
    cyc = list(range(1, n + 1))
elif mode == "reverse":
    cyc = [1] + list(range(n, 1, -1))
else:
    cyc = list(range(1, n + 1))
    rng.shuffle(cyc)
nxt = [0] * (n + 1)
for i in range(n):
    nxt[cyc[i]] = cyc[(i + 1) % n]
codes = rng.sample(range(1, 10**5 + 1), n)

rides = []
for _ in range(q):
    a = rng.randint(1, n)
    if mode == "wrap":
        s = rng.randint(10**9 - 10**6, 10**9)
        t = rng.randint(10**9 - 10**6, 10**9)
    elif mode == "laps" and rng.random() < 0.6:
        s = n * rng.randint(1, max(1, 10**9 // n))
        t = rng.randint(1, 10**9)
        if rng.random() < 0.5:
            s, t = t, s
    else:
        s = rng.randint(1, maxst)
        t = rng.randint(1, maxst)
    rides.append(f"{a} {s} {t}")
print(n)
print(" ".join(map(str, codes)))
print(" ".join(map(str, nxt[1:])))
print(q)
print("\n".join(rides))
