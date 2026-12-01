# Args: seed mode. Prints one number n.
# mode 0: n in 1..1000. mode 1: n in 1..10^6. mode 2: n in 10^8..10^9. mode 3: n near 10^9 (10^9 - 1000..10^9).
# mode 4: n = 10^9 exactly. mode 5: n in 1..9 (one digit).
import random
import sys

args = sys.stdin.readline().split()
seed, mode = int(args[0]), int(args[1])
rng = random.Random(seed)
if mode == 0:
    n = rng.randint(1, 1000)
elif mode == 1:
    n = rng.randint(1, 10 ** 6)
elif mode == 2:
    n = rng.randint(10 ** 8, 10 ** 9)
elif mode == 3:
    n = rng.randint(10 ** 9 - 1000, 10 ** 9)
elif mode == 4:
    n = 10 ** 9
else:
    n = rng.randint(1, 9)
print(n)
