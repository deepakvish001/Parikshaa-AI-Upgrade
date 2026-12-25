import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def roman(n):
    out = ""
    for v, s in [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"), (100, "C"), (90, "XC"), (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]:
        while n >= v:
            out += s
            n -= v
    return out
print(q)
for i in range(q):
    if kind == "small":
        n = rng.randint(1, 40)
    elif kind == "pairs":
        n = rng.choice([4, 9, 40, 90, 400, 900]) + rng.choice([0, 1000, 2000, 3000]) * rng.randint(0, 1)
        n = min(n, 3999)
    elif kind == "hundreds":
        n = rng.randint(0, 3) * 1000 + rng.choice([400, 900]) + rng.randint(0, 99)
    elif kind == "long":
        n = rng.choice([3888, 3333, 2888, 1888, 3878])
    else:
        n = rng.randint(1, 3999)
    token = str(n) if kind == "digits" else roman(n) if kind == "letters" else rng.choice([str(n), roman(n)])
    print(token)
