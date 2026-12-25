import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
t = int(A[2])
fib = [1, 2]
while fib[-1] <= 10**15:
    fib.append(fib[-1] + fib[-2])
print(t)
for _ in range(t):
    if kind == "tiny":
        low = rng.randint(1, 60)
        high = rng.randint(low, 90)
        k = rng.randint(1, 4)
    elif kind == "mid":
        low = rng.randint(1, 400)
        high = rng.randint(low, 1500)
        k = rng.randint(1, 6)
    elif kind == "edge":
        a = fib[rng.randint(1, 12)] + rng.randint(-1, 1)
        b = fib[rng.randint(1, 12)] + rng.randint(-1, 1)
        low, high = sorted([max(1, a), max(1, b)])
        k = rng.randint(1, 4)
    elif kind == "point":
        low = high = rng.randint(1, 1000)
        k = rng.randint(1, 4)
    elif kind == "large":
        low = rng.randint(1, 10**15)
        high = rng.randint(low, 10**15)
        k = rng.randint(1, 36)
    elif kind == "wide":
        low = rng.randint(1, 100)
        high = 10**15 - rng.randint(0, 1000)
        k = rng.randint(8, 22)
    elif kind == "fib":
        a = fib[rng.randint(40, 70)] + rng.randint(-2, 2)
        b = fib[rng.randint(40, 70)] + rng.randint(-2, 2)
        low, high = sorted([a, b])
        k = rng.randint(1, 36)
    else:
        low = rng.randint(1, 1000)
        high = 10**15
        k = rng.choice([1, 2, 35, 36, 37, 40])
    print(low, high, k)
