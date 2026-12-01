# Args: seed mode. Prints one number n.
# mode 0: n in 1..1000. mode 1: n in 1..20000. mode 2: n in 150000..200000. mode 3: n = 200000.
# mode 4: n = 1. mode 5: n = 2^k or 2^k - 1 or 2^k + 1 for a random k from 1 to 17.
import random
import sys

args = sys.stdin.readline().split()
seed, mode = int(args[0]), int(args[1])
rng = random.Random(seed)
if mode == 0:
    n = rng.randint(1, 1000)
elif mode == 1:
    n = rng.randint(1, 20000)
elif mode == 2:
    n = rng.randint(150000, 200000)
elif mode == 3:
    n = 200000
elif mode == 4:
    n = 1
else:
    n = 2 ** rng.randint(1, 17) + rng.randint(-1, 1)
print(n)
