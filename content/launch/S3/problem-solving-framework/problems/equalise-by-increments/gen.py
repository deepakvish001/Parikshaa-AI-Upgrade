# Args: seed n mode. Prints one test: "n", then n counts on 1 line.
# Modes:
#   small  - counts from 1 to 12, so the answer is small (the brute checks these)
#   random - counts anywhere in 1..10^9
#   big    - counts in 10^9 - 1000 .. 10^9, so the total passes 2^31 from n = 3 on
#   spread - 1 count is 1, the others are near 10^9: the answer is near (n - 1) * 10^9
#   equal  - every count is the same: the answer is 0 days
#   dupmin - the smallest count appears many times, the rest are random
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
V = 10**9
if mode == "small":
    a = [rng.randint(1, 12) for _ in range(n)]
elif mode == "big":
    a = [rng.randint(V - 1000, V) for _ in range(n)]
elif mode == "spread":
    a = [rng.randint(V - 10**6, V) for _ in range(n)]
    a[rng.randrange(n)] = 1
elif mode == "equal":
    v = rng.randint(1, V)
    a = [v] * n
elif mode == "dupmin":
    low = rng.randint(1, 1000)
    a = [low if rng.random() < 0.4 else rng.randint(low, V) for _ in range(n)]
    a[rng.randrange(n)] = low
else:
    a = [rng.randint(1, V) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
