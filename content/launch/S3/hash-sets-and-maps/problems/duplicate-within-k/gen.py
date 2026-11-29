# Args: seed n k mode. Prints one test: n and k, then n pass numbers (1..10^6). k = 0 means a random k.
# Modes:
#   small    - numbers 1..5, so repeats are everywhere (the brute checks these)
#   random   - numbers 1..10^6
#   distinct - every number different: the answer is NO
#   far      - numbers repeat with period k + 1, so every repeat is 1 scan too far: NO
#   reuse    - a number repeats far apart 2 times and then once within k (first-seen index fails)
#   late     - all different except 1 pair within k near the end
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)
M = 10 ** 6

if mode == "small":
    a = [rng.randint(1, 5) for _ in range(n)]
elif mode == "random":
    a = [rng.randint(1, M) for _ in range(n)]
elif mode == "distinct":
    a = rng.sample(range(1, M + 1), n)
elif mode == "far":
    base = rng.sample(range(1, M + 1), min(k + 1, n))
    a = [base[i % len(base)] for i in range(n)]
elif mode == "reuse":
    a = rng.sample(range(1, M + 1), n)
    v = a[0]
    # copies of v at distance k + 1 (too far), then 1 copy at distance k from the last one
    p = 0
    while p + 2 * k + 1 < n:
        p += k + 1
        a[p] = v
    if p + k < n and p > 0:
        a[p + k] = v
else:  # late
    a = rng.sample(range(1, M + 1), n)
    if n >= 2:
        j = rng.randint(max(1, n - 10), n - 1)
        i = max(0, j - rng.randint(1, k))
        a[j] = a[i]
print(n, k)
print(" ".join(map(str, a)))
