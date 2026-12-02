# Args: seed t maxn mode fixn. Prints one test file: t, then t lines "n k".
# n is maxn for every test when fixn is 1, else uniform in 1..maxn. The total of n is kept at
# most 5 * 10^5: when the sizes would pass it, the last ones are cut down. With m = (n + 1) / 2
# rounded down (the most scooters that fit), the modes pick k as follows:
#   random - uniform in 0..n (often no answer when n is large)
#   feas   - uniform in 0..m (an answer exists)
#   max    - k = m
#   maxp1  - k = m + 1 when that is at most n, else k = n
#   zero   - k = 0
#   full   - k = n
#   oddmax - n is made odd (n - 1 when n is even and above 1), and k = m
import random
import sys

LIMIT = 500000
args = sys.stdin.readline().split()
seed, t, maxn, mode, fixn = int(args[0]), int(args[1]), int(args[2]), args[3], int(args[4])
rng = random.Random(seed)
ns = [maxn if fixn else rng.randint(1, maxn) for _ in range(t)]
total = 0
for i in range(len(ns)):
    room = LIMIT - total - (len(ns) - i - 1)
    if ns[i] > room:
        ns[i] = max(1, room)
    total += ns[i]
lines = []
for n in ns:
    if mode == "oddmax" and n % 2 == 0 and n > 1:
        n -= 1
    m = (n + 1) // 2
    if mode == "random":
        k = rng.randint(0, n)
    elif mode == "feas":
        k = rng.randint(0, m)
    elif mode in ("max", "oddmax"):
        k = m
    elif mode == "maxp1":
        k = m + 1 if m + 1 <= n else n
    elif mode == "zero":
        k = 0
    elif mode == "full":
        k = n
    else:
        raise SystemExit("unknown mode " + mode)
    lines.append(f"{n} {k}")
print(len(lines))
print("\n".join(lines))
