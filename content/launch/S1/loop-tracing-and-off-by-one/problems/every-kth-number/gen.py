# Args: seed [mode]. Prints "n k" with 1 <= n <= 10^6, 1 <= k <= 10^6 and n // k <= 100000
# (so at most 100000 numbers are printed).
# Modes: any (default), small (n <= 40, k <= 12), large (n in 900000..10^6), max (n = 10^6, k = 10),
# divides (k divides n, so n itself is printed), empty (k > n, so the line is empty).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "small":
    n = rng.randint(1, 40)
    k = rng.randint(1, 12)
elif mode == "large":
    n = rng.randint(900000, 1000000)
    k = rng.randint(10, 2000)
elif mode == "max":
    n = 1000000
    k = 10
elif mode == "divides":
    k = rng.randint(1, 30)
    n = k * rng.randint(1, 30)
elif mode == "empty":
    n = rng.randint(1, 999999)
    k = rng.randint(n + 1, 1000000)
else:
    n = rng.randint(1, 1000000)
    k = rng.randint(max(1, n // 100000), 1000000)
while n // k > 100000:
    k += 1
print(n, k)
