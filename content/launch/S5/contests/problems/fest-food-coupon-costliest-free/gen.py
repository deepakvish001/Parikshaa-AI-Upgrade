import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
if kind == "small":
    price = [rng.randint(1, 9) for _ in range(n)]
    B = rng.randint(0, 25)
elif kind == "equal":
    p = rng.choice([1, 7, big])
    price = [p] * n
    B = p * rng.randint(0, n) - rng.randint(0, 1)
elif kind == "exact":
    price = [rng.randint(1, 50) for _ in range(n)]
    pick = sorted(rng.sample(price, rng.randint(1, n)))
    B = sum(pick) - pick[-1]
elif kind == "zero":
    price = [rng.randint(1, 5) for _ in range(n)]
    B = 0
elif kind == "all":
    price = [rng.randint(big // 2, big) for _ in range(n)]
    B = 4 * 10**10
elif kind == "large":
    price = [rng.randint(1, big) for _ in range(n)]
    B = sum(price) * rng.randint(20, 70) // 100
elif kind == "heavy":
    price = [rng.randint(big - 1000, big) for _ in range(n)]
    B = (n // 2) * big
elif kind == "powers":
    price = [min(big, 2**i) for i in range(n)]
    rng.shuffle(price)
    B = rng.randint(1, 2**min(n, 30))
elif kind == "falling":
    price = sorted((rng.randint(1, big) for _ in range(n)), reverse=True)
    B = sum(price) // 3
B = max(0, min(B, 4 * 10**10))
print(n, B)
print(*price)
