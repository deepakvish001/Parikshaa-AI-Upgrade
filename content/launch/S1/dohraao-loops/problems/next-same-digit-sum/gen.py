# Args: seed mode. Prints one number n.
# mode 0: n in 1..1000. mode 1: n in 1..10^4. mode 2: n in 9 * 10^4..10^5. mode 3: n = 10^5.
# mode 4: a "round" n: a digit 1..9 followed by zeros, or a run of nines. mode 5: n in 1..9.
import random
import sys

args = sys.stdin.readline().split()
seed, mode = int(args[0]), int(args[1])
rng = random.Random(seed)
if mode == 0:
    n = rng.randint(1, 1000)
elif mode == 1:
    n = rng.randint(1, 10 ** 4)
elif mode == 2:
    n = rng.randint(9 * 10 ** 4, 10 ** 5)
elif mode == 3:
    n = 10 ** 5
elif mode == 4:
    k = rng.randint(1, 4)
    if rng.random() < 0.5:
        n = rng.randint(1, 9) * 10 ** k
    else:
        n = 10 ** (k + 1) - 1
else:
    n = rng.randint(1, 9)
print(n)
