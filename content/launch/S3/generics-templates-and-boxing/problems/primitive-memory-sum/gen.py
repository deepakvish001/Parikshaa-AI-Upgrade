# Args: seed n mode. Prints one test: the single line "n s A C".
# Modes:
#   random - s, A, C anywhere in their ranges
#   max    - s, A, C at their largest: A = 10^6, C = 10^9, s = 10^9
#   small  - A and C from 1 to 9: the first values are small, then they grow and wrap
#   flat   - A = 1, C = 0: every value equals s, so the answer is n * s^2 mod (10^9 + 7)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
if mode == "max":
    s, A, C = 10 ** 9, 10 ** 6, 10 ** 9
elif mode == "small":
    s, A, C = rng.randint(0, 9), rng.randint(1, 9), rng.randint(1, 9)
elif mode == "flat":
    s, A, C = rng.randint(0, 10 ** 9), 1, 0
else:
    s, A, C = rng.randint(0, 10 ** 9), rng.randint(1, 10 ** 6), rng.randint(0, 10 ** 9)
print(n, s, A, C)
