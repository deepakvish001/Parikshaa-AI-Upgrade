import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, gap, k, longest = A[1], A[2], A[3], A[4]
lengths = rng.sample(range(1, longest + 1), k)
lengths.sort()
prices, price = [], rng.randint(1, 20)
for _ in range(k):
    prices.append(min(price, 10000))
    price += rng.randint(1, 2 * price)
kinds = list(zip(lengths, prices))
rng.shuffle(kinds)
days, d = [], 0
for _ in range(n):
    d += rng.randint(1, gap)
    days.append(d)
print(n, k)
for length, cost in kinds:
    print(length, cost)
print(*days)
