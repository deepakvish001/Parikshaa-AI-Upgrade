import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for i in range(n):
    side = rng.choice("BS")
    price = rng.randint(1, 8)
    kilos = rng.randint(1, 9)
    if kind == "wide":
        price = rng.randint(1, 10**9)
        kilos = rng.randint(1, 10**9)
    elif kind == "oneprice":
        price = 7
    elif kind == "apart":
        price = rng.randint(1, 10**5) if side == "B" else rng.randint(10**8, 10**9)
        kilos = rng.randint(10**8, 10**9)
    elif kind == "allbuy":
        side = "B"
        kilos = 10**9
    elif kind == "sweep":
        if i < n - n // 10:
            side = "S"
            price = rng.randint(1, 10**6)
            kilos = rng.randint(1, 10)
        else:
            side = "B"
            price = 10**9
            kilos = rng.randint(1, 100)
    elif kind == "ladder":
        side = "B" if i % 2 == 0 else "S"
        price = 1000 + i if side == "B" else rng.randint(1, 1000 + i)
    elif kind == "halves":
        side = "B" if i < n // 2 else "S"
        price = rng.randint(1, 10**9)
        kilos = rng.randint(1, 10**9)
    print(side, price, kilos)
