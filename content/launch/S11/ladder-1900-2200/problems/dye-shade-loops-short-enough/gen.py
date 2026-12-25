import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
kind = A[1]
rich = [963761198400, 10**12, 2**39, 999983**2, 999999999989, 3**25, 2 * 5 * 99999999977, 999983 * 999979, 735134400000, 614889782588]
if kind == "small":
    m = rng.randint(1, 80)
elif kind == "power":
    m = rng.choice([2, 3, 5, 7]) ** rng.randint(1, 4)
elif kind == "comp":
    m = rng.choice([360, 1001, 1024, 945, 2310])
else:
    m = rich[A[2]]
while True:
    a = rng.randint(1, max(2, m if rng.random() < 0.8 else 10**12))
    if a <= 10**12 and math.gcd(a, m) == 1:
        break
if kind == "large" and len(A) > 3:
    a = [1, m - 1][A[3]]
if m <= 5000:
    t = rng.choice([1, 2, 3, 4, 6, 10, 20, 100, m])
else:
    t = rng.choice([10**12, 10**12, 10**6, 1000]) if kind != "large" or A[0] % 2 else 10**12
print(m, a, max(1, t))
