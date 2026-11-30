# Args: seed digits [kind]. Prints one whole number n with 0 <= n <= 10^18 whose octal form has `digits` digits (1..20).
# kind 0 (default): a random such n; kind 1: the power of 8 with that many octal digits (1 then zeros);
# kind 2: the number whose octal digits are all 7. Anything above 10^18 is cut down to 10^18.
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
rng = random.Random(seed)
d = int(args[1])
kind = int(args[2]) if len(args) > 2 else 0
if kind == 1:
    n = 8 ** (d - 1)
elif kind == 2:
    n = 8 ** d - 1
elif d == 1:
    n = rng.randint(0, 7)
else:
    n = rng.randint(8 ** (d - 1), 8 ** d - 1)
print(min(n, 10 ** 18))
