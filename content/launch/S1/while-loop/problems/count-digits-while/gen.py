# Args: seed [digits]. Prints one whole number n with 0 <= n <= 10^18.
# With digits d (1..19): n has exactly d digits (d = 19 gives 10^18, the only allowed 19-digit number).
# Without digits: the number of digits is picked at random from 1 to 18 first.
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
rng = random.Random(seed)
d = int(args[1]) if len(args) > 1 else rng.randint(1, 18)
if d == 19:
    n = 10 ** 18
elif d == 1:
    n = rng.randint(0, 9)
else:
    n = rng.randint(10 ** (d - 1), 10 ** d - 1)
print(n)
