import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


q, kind = A[1], A[2]


def clunks(x, k):
    carry = total = 0
    while x or k:
        carry = 1 if x % 10 + k % 10 + carry >= 10 else 0
        total += carry
        x //= 10
        k //= 10
    return total


TOP = 10**18
print(q)
for _ in range(q):
    if kind == "small":
        low, high = sorted(arr(2, 0, 400))
        k = rng.randint(1, 400)
    elif kind == "high":
        low = TOP - rng.randint(0, 1500)
        high = min(TOP, low + rng.randint(0, 700))
        k = rng.choice([rng.randint(1, TOP), rng.randint(1, 1000), TOP, TOP - rng.randint(1, 50)])
    elif kind == "nines":
        k = 10 ** rng.randint(2, 18) - rng.randint(1, 3)
        low = rng.randint(0, 200)
        high = low + rng.randint(0, 400)
    elif kind == "turn":
        low = 10 ** rng.randint(2, 17) - rng.randint(1, 60)
        high = low + rng.randint(0, 120)
        k = rng.randint(1, 120)
    else:
        low = rng.randint(0, 10**6)
        high = TOP - rng.randint(0, 10**6)
        k = rng.randint(1, TOP)
    x = rng.choice([low, high, rng.randint(low, high)])
    c = clunks(x, k)
    if c > 18 or rng.random() < 0.1:
        c = rng.randint(0, 18)
    print(low, high, k, c)
