import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
odd = ["AB", "4o", "l2", "12.5", "-", "+", "--3", "3-", "NA", "1,000", "0x1F", "2147483648", "-2147483649", "99999999999", "1e3", "#7"]
fine = ["0", "-0", "007", "+9", "-5", "2147483647", "-2147483648", "100", "+0"]
print(n)
for _ in range(n):
    if kind == "bad":
        print(rng.choice(odd))
    elif kind == "big":
        print(rng.choice([2147483647, 2147483646, 2147483648, 2000000000]))
    else:
        r = rng.randint(1, 10)
        print(rng.randint(-10, 100) if r <= 5 else rng.choice(fine) if r <= 7 else rng.choice(odd))
