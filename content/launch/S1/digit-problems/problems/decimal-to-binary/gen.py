# Args: seed bits [kind]. Prints one whole number n with 0 <= n <= 10^18 whose binary form has `bits` digits (1..60).
# kind 0 (default): a random such n; kind 1: the power of 2 with that many binary digits (1 then zeros);
# kind 2: the number whose binary digits are all 1. Anything above 10^18 is cut down to 10^18.
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
rng = random.Random(seed)
b = int(args[1])
kind = int(args[2]) if len(args) > 2 else 0
if kind == 1:
    n = 2 ** (b - 1)
elif kind == 2:
    n = 2 ** b - 1
elif b == 1:
    n = rng.randint(0, 1)
else:
    n = rng.randint(2 ** (b - 1), 2 ** b - 1)
print(min(n, 10 ** 18))
