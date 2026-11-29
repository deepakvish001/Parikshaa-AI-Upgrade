# Args: seed nlo nhi vlo vhi. Prints n (nlo <= n <= nhi) on line 1 and n whole numbers (vlo..vhi) on line 2.
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, vlo, vhi = (int(x) for x in args[:5])
rng = random.Random(seed)
n = rng.randint(nlo, nhi)
print(n)
print(*[rng.randint(vlo, vhi) for _ in range(n)])
