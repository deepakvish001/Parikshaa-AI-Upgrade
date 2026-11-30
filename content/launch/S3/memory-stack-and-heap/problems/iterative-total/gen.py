# Args: seed n mode. Prints one test.
# Modes: random (digits 0..9), nines (every digit 9: largest totals), zeros (every digit 0),
#        low (digits 0..2), lead (starts with a run of zeros, then random digits).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
if mode == "nines":
    s = "9" * n
elif mode == "zeros":
    s = "0" * n
elif mode == "low":
    s = "".join(rng.choice("012") for _ in range(n))
elif mode == "lead":
    k = rng.randint(1, n)
    s = "0" * k + "".join(rng.choice("0123456789") for _ in range(n - k))
else:
    s = "".join(rng.choice("0123456789") for _ in range(n))
print(n)
print(s)
