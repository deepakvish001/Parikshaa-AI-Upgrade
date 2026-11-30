# Args: seed n [mode]. Prints one test: one word of n lowercase letters.
# Modes: random (default), one (one letter repeated), few (only 3 different letters),
#        all (every letter of the alphabet appears; needs n >= 26), ends (only 'a' and 'z').
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
LOW = string.ascii_lowercase
if mode == "one":
    s = rng.choice(LOW) * n
elif mode == "few":
    pick = rng.sample(LOW, 3)
    s = "".join(rng.choice(pick) for _ in range(n))
elif mode == "all":
    t = list(LOW) + [rng.choice(LOW) for _ in range(n - 26)]
    rng.shuffle(t)
    s = "".join(t)
elif mode == "ends":
    s = "".join(rng.choice("az") for _ in range(n))
else:
    s = "".join(rng.choice(LOW) for _ in range(n))
print(s)
