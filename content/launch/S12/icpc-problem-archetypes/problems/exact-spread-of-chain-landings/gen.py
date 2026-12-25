import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, mode = A[1], A[2]
BIG = 10**9
print(t)
for _ in range(t):
    if mode == "small":
        n, m = rng.randint(1, 40), rng.randint(1, 30)
        a, b = rng.randint(0, 50), rng.randint(0, 50)
    elif mode == "flat":
        n, m = rng.randint(1, 30), rng.randint(1, 20)
        a, b = m * rng.randint(0, 3), rng.randint(0, 40)
    elif mode == "shared":
        g = rng.randint(2, 6)
        m = g * rng.randint(1, 8)
        a, b = g * rng.randint(0, 9), rng.randint(0, 40)
        n = rng.randint(1, 80)
    elif mode == "few":
        n, m = rng.randint(1, 3), rng.randint(1, 1000)
        a, b = rng.randint(0, 1000), rng.randint(0, 1000)
    elif mode == "max":
        n, m = BIG - rng.randint(0, 3), BIG - rng.randint(0, 100)
        a, b = BIG - rng.randint(0, 1000), BIG - rng.randint(0, 1000)
    elif mode == "golden":
        n, m = BIG - rng.randint(0, 1000), rng.choice([701408733, 433494437, 267914296])
        a, b = {701408733: 433494437, 433494437: 267914296, 267914296: 165580141}[m], rng.randint(0, BIG)
    elif mode == "edge":
        n = rng.randint(BIG // 2, BIG)
        m = BIG
        a = rng.choice([1, BIG - 1, BIG // 2, BIG // 3, 0])
        b = rng.choice([0, BIG - 1, BIG, 1])
    elif mode == "once":
        m = rng.randint(BIG // 2, BIG)
        a = 1
        b = rng.randint(0, 1000)
        n = rng.randint(1, m - b)
    else:
        n, m = rng.randint(1, BIG), rng.randint(1, BIG)
        a, b = rng.randint(0, BIG), rng.randint(0, BIG)
    print(n, m, a, b)
