# Args: seed lo hi minlen maxlen. Prints one line: a ticket number from lo to hi and a first name.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi, minlen, maxlen = (int(x) for x in args[:5])
rng = random.Random(seed)
ticket = rng.randint(lo, hi)
n = rng.randint(minlen, maxlen)
letters = "abcdefghijklmnopqrstuvwxyz"
name = rng.choice(letters).upper() + "".join(rng.choice(letters) for _ in range(n - 1))
print(ticket, name)
