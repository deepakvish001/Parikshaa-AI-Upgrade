import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import string
n, kind = A[1], A[2]
print(n)
for _ in range(n):
    roll = 2000000000 if kind == "big" else rng.randint(1, 2000000000 if kind == "mix" else 500)
    name = "".join(rng.choice(string.ascii_lowercase) for _ in range(rng.randint(1, 15)))
    if kind == "big":
        fund = rng.choice([-1, 1]) * rng.randint(3000000000, 10**18)
        locker = rng.randint(2147483648, 4294967295)
        km = rng.randint(10**14, 10**15)
    elif kind == "zero":
        fund, locker, km = 0, 0, 0
    elif kind == "small":
        fund, locker, km = rng.randint(-100, 100), rng.randint(0, 70), rng.randint(0, 5000)
    else:
        fund = rng.randint(-10**18, 10**18)
        locker = rng.randint(0, 4294967295)
        km = rng.randint(0, 10**15)
    print(roll, rng.choice(string.ascii_uppercase), name, fund, locker, "%d.%06d" % (km // 10**6, km % 10**6))
