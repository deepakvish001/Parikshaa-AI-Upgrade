# Args: seed n k [mode]. Prints one test: n distinct names and the team size k.
# k = 0 in the args means: draw k at random from 1..n.
# Modes: random (default, names of 1 to 5 letters), long (every name has 5 letters),
#        short (every name has 1 or 2 letters).
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n, k = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)
lo, hi = {"long": (5, 5), "short": (1, 2)}.get(mode, (1, 5))
names = []
while len(names) < n:
    s = "".join(rng.choice(string.ascii_lowercase) for _ in range(rng.randint(lo, hi)))
    if s not in names:
        names.append(s)
assert 1 <= k <= n <= 16
print(n, k)
print(" ".join(names))
