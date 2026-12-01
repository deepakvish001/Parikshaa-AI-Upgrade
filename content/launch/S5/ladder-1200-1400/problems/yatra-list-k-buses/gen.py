# Args: seed n k [mode]. Prints one test: n token numbers and k buses.
# Modes: random (default), kbig (k is set above n, so some buses are empty),
#        exact (n is cut down to a multiple of k), ones (k = 1).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "kbig":
    k = min(50000, n + rng.randint(1, max(1, n)))
elif mode == "exact":
    n = max(k, n - n % k)
elif mode == "ones":
    k = 1
tokens = [rng.randint(1, 10**6) for _ in range(n)]
print(n, k)
print(" ".join(map(str, tokens)))
