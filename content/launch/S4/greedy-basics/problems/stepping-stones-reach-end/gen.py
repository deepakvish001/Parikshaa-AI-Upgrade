# Args: seed n maxv mode [z]. Prints one test: n, then the n jump lengths a[1..n].
# Size note: the statement allows n up to 2 * 10^5 and a[i] up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use small values
# (maxv <= 99, at most 3 bytes each); mode "rarebig" adds a few values near 10^9 to them.
# Modes:
#   random  - every a[i] uniform in 0..maxv
#   sparse  - a[i] is 0 with chance 1/4, else uniform in 1..maxv (stuck somewhere in the middle);
#             stone 1 is never 0 here
#   pos     - every a[i] in 1..maxv (no 0 stone at all: always YES)
#   wall    - stones 1..z-1 have 1..min(maxv, z - i) (each reaches at most stone z), stone z is 0,
#             and the stones after z have big jumps. You get exactly to stone z and no further.
#             This traps solutions that take i + a[i] from stones they never reach.
#   hopzero - a repeated block "2 3 1 0" style: the longest jump lands on a 0 stone, a shorter
#             jump goes on. Traps "always take the longest jump".
#   ones    - every a[i] = 1: the path visits every stone, the answer is YES
#   zerojump- many 0 stones, each one jumped over by the stone before it (a[i] = 2 before a 0)
#   rarebig - small random values, plus about 20 values near 10^9
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
z = int(args[4]) if len(args) > 4 else max(1, n // 2)
rng = random.Random(seed)

if mode == "pos":
    a = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "wall":
    z = max(1, min(z, n - 1)) if n > 1 else 1
    a = []
    for i in range(1, n + 1):
        if i < z:
            a.append(rng.randint(1, max(1, min(maxv, z - i))))
        elif i == z:
            a.append(0)
        else:
            a.append(rng.randint(max(1, maxv // 2), maxv))
elif mode == "hopzero":
    a = []
    while len(a) < n:
        a.extend([2, 3, 1, 0])
    a = a[:n]
elif mode == "ones":
    a = [1] * n
elif mode == "zerojump":
    a = []
    while len(a) < n:
        a.extend([2, 0] if rng.random() < 0.5 else [1])
    a = a[:n]
elif mode == "sparse":
    a = [0 if rng.random() < 0.25 else rng.randint(1, maxv) for _ in range(n)]
    a[0] = rng.randint(1, maxv)
elif mode == "rarebig":
    a = [rng.randint(0, maxv) for _ in range(n)]
    for _ in range(20):
        a[rng.randrange(n)] = rng.randint(10**9 - 1000, 10**9)
else:
    a = [rng.randint(0, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
