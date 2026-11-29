# Args: seed n mode. Prints one test.
# Modes:
#   random - a_i in 0..10^4
#   max    - every a_i = 10^4 (largest totals; with n >= 83160 some b_j reaches 128 * 10^4)
#   ones   - every a_i = 1 (b_j is the number of divisors of j)
#   small  - a_i in 0..9
#   sparse - most a_i are 0, a few are large
import random
import sys

TOP = 10 ** 4
args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
if mode == "max":
    a = [TOP] * n
elif mode == "ones":
    a = [1] * n
elif mode == "small":
    a = [rng.randint(0, 9) for _ in range(n)]
elif mode == "sparse":
    a = [rng.randint(1, TOP) if rng.random() < 0.05 else 0 for _ in range(n)]
else:
    a = [rng.randint(0, TOP) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
