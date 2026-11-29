# Args: seed [digits] [d]. Prints one line "n d" with 0 <= n <= 10^18 and 0 <= d <= 9.
# With digits k (1..19): n has exactly k digits (k = 19 gives 10^18, the only allowed 19-digit number).
# Each digit of n is d with chance 0.3, so d usually appears a few times. Missing args are picked at random.
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
rng = random.Random(seed)
k = int(args[1]) if len(args) > 1 else rng.randint(1, 18)
d = int(args[2]) if len(args) > 2 else rng.randint(0, 9)
if k == 19:
    n = 10 ** 18
else:
    digits = []
    for i in range(k):
        if rng.random() < 0.3:
            x = d
        else:
            x = rng.randint(0, 9)
        if i == 0 and k > 1 and x == 0:
            x = rng.randint(1, 9)
        digits.append(x)
    n = 0
    for x in digits:
        n = n * 10 + x
print(n, d)
