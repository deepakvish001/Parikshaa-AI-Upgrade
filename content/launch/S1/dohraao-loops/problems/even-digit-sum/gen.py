# Args: seed dlo dhi pool. Prints one bill number n with a random digit count in dlo..dhi (at most 18).
# pool 0: any digits, 1: only even digits, 2: only odd digits. The first digit is never 0.
# dlo = 19 is special: it prints 10^18, the only allowed number with 19 digits. dhi = 0 prints 0.
import random
import sys

args = sys.stdin.readline().split()
seed, dlo, dhi, pool = (int(x) for x in args[:4])
rng = random.Random(seed)
if dlo == 19:
    print(10 ** 18)
elif dhi == 0:
    print(0)
else:
    digits = {0: "0123456789", 1: "02468", 2: "13579"}[pool]
    k = rng.randint(dlo, dhi)
    first = rng.choice([c for c in digits if c != "0"])
    rest = "".join(rng.choice(digits) for _ in range(k - 1))
    print(first + rest)
