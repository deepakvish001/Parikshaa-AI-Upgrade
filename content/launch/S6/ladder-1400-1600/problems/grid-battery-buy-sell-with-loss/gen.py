import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, P = A[1], A[2], A[3]
if kind in ("climb", "exact", "rich", "lossy"):
    # anti modes: a climbing price where one sale keeps moving later, gains equal to the loss or one
    # more, a profit far past 32 bits, and a large loss that must be charged once per sale
    if kind == "climb":
        f = rng.randint(1, 5)
        price = [rng.randint(1, 50) for _ in range(n // 4)]
        price += sorted(arr(n - len(price), 100, P))
    elif kind == "exact":
        f = P // 10
        price = []
        while len(price) < n:
            low = rng.randint(1, P // 2)
            price += [low, low + f + rng.choice([0, 0, 1, -1])]
        price = price[:n]
    elif kind == "rich":
        f = rng.randint(0, 9)
        price = arr(n // 2, 1, 10) + arr(n - n // 2, P - 10, P)
    else:
        f = P // 3
        price = []
        level = 1
        while len(price) < n:
            price.append(rng.randint(1, P // 10))
            for _ in range(rng.randint(1, 3)):
                price.append(rng.randint(P // 3, P))
        price = price[:n]
    print(n, f)
    print(*price)
    sys.exit()
if kind == "random":
    f = rng.randint(0, P // 3)
    price = arr(n, 1, P)
elif kind == "free":
    f = 0
    price = arr(n, 1, P)
elif kind == "waves":
    f = rng.randint(0, 3)
    price = sorted(arr(n, 1, P))
    for i in range(0, n - 1, 3):
        price[i], price[i + 1] = price[i + 1], price[i]
else:
    f = P
    price = arr(n, 1, P)
print(n, f)
print(*price)
