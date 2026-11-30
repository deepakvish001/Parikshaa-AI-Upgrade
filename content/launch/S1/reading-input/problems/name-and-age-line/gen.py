# Args: seed minlen maxlen agelo agehi. Prints one line: a name and an age.
import random
import sys

args = sys.stdin.readline().split()
seed, minlen, maxlen, agelo, agehi = (int(x) for x in args[:5])
rng = random.Random(seed)
n = rng.randint(minlen, maxlen)
letters = "abcdefghijklmnopqrstuvwxyz"
name = rng.choice(letters).upper() + "".join(rng.choice(letters) for _ in range(n - 1))
print(name, rng.randint(agelo, agehi))
