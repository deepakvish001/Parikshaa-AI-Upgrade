import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def name(n):
    out = ""
    while n > 0:
        n -= 1
        out = chr(65 + n % 26) + out
        n //= 26
    return out
def pick():
    if kind == "small":
        return rng.randint(1, 60)
    if kind == "multiples":
        return 26 * rng.randint(1, 60)
    if kind == "edges":
        k = rng.randint(1, 8)
        total = sum(26 ** i for i in range(1, k + 1))
        return total + rng.choice([-1, 0, 1])
    if kind == "big":
        return rng.randint(10**11, 10**12)
    return rng.randint(1, 10 ** rng.randint(1, 12))
print(q)
for i in range(q):
    n = pick()
    form = rng.randint(0, 1) if kind != "digits" else 0
    print(name(n) if form or kind == "letters" else n)
