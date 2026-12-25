import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def one():
    r = rng.randint(1, 100)
    if kind == "good" or r <= 45:
        return str(rng.randint(0, 100))
    if kind == "junk":
        return rng.choice(["x", "4x", "--2", "+", "-", "1.5", "+-3", "ab", "7-"])
    if r <= 60:
        return rng.choice(["-", "+"]) + str(rng.randint(0, 100))
    if r <= 80:
        return str(rng.choice([2147483647, -2147483648, 2147483648, -2147483649, 9999999999, 123456789012345]))
    return rng.choice(["x", "4x", "--2", "+", "-", "1.5", "+-3", "ab", "7-", "007", "-0"])
print(n)
for _ in range(n):
    print("2147483647" if kind == "max" else one())
