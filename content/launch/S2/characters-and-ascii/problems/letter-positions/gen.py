# Args: seed n [mode]. Prints one test: one word of n letters.
# Modes: random (default: small and capital letters), lower (small only), upper (capitals only),
#        ends (only a, z, A and Z), name (one capital, then small letters).
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
if mode == "lower":
    pool = string.ascii_lowercase
elif mode == "upper":
    pool = string.ascii_uppercase
elif mode == "ends":
    pool = "azAZ"
else:
    pool = string.ascii_letters
s = [rng.choice(pool) for _ in range(n)]
if mode == "name":
    s = [rng.choice(string.ascii_lowercase) for _ in range(n)]
    s[0] = rng.choice(string.ascii_uppercase)
print("".join(s))
