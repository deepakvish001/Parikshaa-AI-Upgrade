# Args: seed n [mode]. Prints one test.
# Modes: random (default: capitals, small letters and digits), digits (only digits), letters (only letters),
#        nines (only '9', the biggest sum), zeros (letters and '0' only, so the sum is 0),
#        digitheavy (about 80% digits).
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
LET = string.ascii_letters
DIG = string.digits
if mode == "digits":
    s = "".join(rng.choice(DIG) for _ in range(n))
elif mode == "letters":
    s = "".join(rng.choice(LET) for _ in range(n))
elif mode == "nines":
    s = "9" * n
elif mode == "zeros":
    s = "".join(rng.choice(LET + "0000000000") for _ in range(n))
elif mode == "digitheavy":
    s = "".join(rng.choice(DIG) if rng.random() < 0.8 else rng.choice(LET) for _ in range(n))
else:
    s = "".join(rng.choice(LET + DIG) for _ in range(n))
print(s)
