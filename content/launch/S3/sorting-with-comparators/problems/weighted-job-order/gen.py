# Args: seed n mode. Prints one test.
# Modes:
#   small  - t, w in 1..6 (many equal ratios; the brute checks these when n <= 14)
#   random - t, w anywhere in 1..10^9
#   near   - pairs of jobs (x + 1, x) and (x, x - 1) with x near 10^9: ratios that differ only
#            in the 18th digit (equal as doubles), each pair with the larger ratio first
#   equal  - every job has the same ratio t / w, so every order costs the same
#   big    - t, w near 10^9 (32-bit products overflow)
#   spread - t and w from 1 to 10^9 on a log scale, so ratios and times disagree often
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 10**9
jobs = []
if mode == "near":
    while len(jobs) < n:
        x = rng.randint(B - 10**6, B - 1)
        jobs.append((x, x - 1))
        if len(jobs) < n:
            jobs.append((x + 1, x))
else:
    a, b = rng.randint(1, 1000), rng.randint(1, 1000)
    for _ in range(n):
        if mode == "small":
            jobs.append((rng.randint(1, 6), rng.randint(1, 6)))
        elif mode == "equal":
            k = rng.randint(1, B // max(a, b))
            jobs.append((a * k, b * k))
        elif mode == "big":
            jobs.append((rng.randint(B - 1000, B), rng.randint(B - 1000, B)))
        elif mode == "spread":
            jobs.append((int(10 ** rng.uniform(0, 9)), int(10 ** rng.uniform(0, 9))))
        else:
            jobs.append((rng.randint(1, B), rng.randint(1, B)))
print(n)
print("\n".join(f"{t} {w}" for t, w in jobs))
