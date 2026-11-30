# Args: seed [digits] [pal]. Prints one whole number n with 0 <= n <= 10^18.
# With digits k (1..19): n has exactly k digits (k = 19 gives 10^18, the only allowed 19-digit number).
# pal = 1: n is a palindrome (the first half is random, the second half mirrors it); pal = 0: n is random.
# Missing args are picked at random (pal is 1 half of the time).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
rng = random.Random(seed)
k = int(args[1]) if len(args) > 1 else rng.randint(1, 18)
pal = int(args[2]) if len(args) > 2 else rng.randint(0, 1)
if k == 19:
    n = 10 ** 18
elif pal == 1:
    half = (k + 1) // 2
    digits = [rng.randint(1 if k > 1 else 0, 9)] + [rng.randint(0, 9) for _ in range(half - 1)]
    full = digits + digits[: k // 2][::-1]
    n = int("".join(map(str, full)))
elif k == 1:
    n = rng.randint(0, 9)
else:
    n = rng.randint(10 ** (k - 1), 10 ** k - 1)
print(n)
