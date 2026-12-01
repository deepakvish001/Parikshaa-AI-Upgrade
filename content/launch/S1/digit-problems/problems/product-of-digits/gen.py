# Args: seed digits [zeros]. Prints one whole number n with 1 <= n <= 10^18 and exactly `digits` digits (1..18).
# zeros = 0 (default): every digit is 1..9, so the product is not 0.
# zeros = 1: digits are 0..9 (the first one is still 1..9), so a 0 can appear and make the product 0.
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
rng = random.Random(seed)
d = int(args[1])
zeros = int(args[2]) if len(args) > 2 else 0
low = 0 if zeros else 1
s = str(rng.randint(1, 9)) + "".join(str(rng.randint(low, 9)) for _ in range(d - 1))
print(s)
