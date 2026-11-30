# Args: seed alo ahi wlo whi. Prints a (alo..ahi) and b = a + w (w in wlo..whi), with b cut down to 10^5.
import random
import sys

args = sys.stdin.readline().split()
seed, alo, ahi, wlo, whi = (int(x) for x in args[:5])
rng = random.Random(seed)
a = rng.randint(alo, ahi)
b = min(a + rng.randint(wlo, whi), 100000)
print(a, b)
