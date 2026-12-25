import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def s(x):
    return sum(map(int, str(x)))

kind = A[1]
sheets = []
count = int(A[2])
while len(sheets) < count:
    pick = rng.random()
    if kind == "small":
        k = rng.randint(1, 30)
        x = rng.randint(1, 300)
        n = x * x + k * s(x)
        if pick < 0.3:
            n = max(1, n + rng.randint(-3, 3))
    elif kind == "twins_small":
        x1 = rng.randint(1, 200)
        x2 = x1 + rng.randint(1, 30)
        d = s(x1) - s(x2)
        if d <= 0 or (x2 * x2 - x1 * x1) % d:
            continue
        k = (x2 * x2 - x1 * x1) // d
        n = x1 * x1 + k * s(x1)
    elif kind == "large":
        k = rng.randint(1, 10**9)
        x = rng.randint(10**8, 999999900)
        n = x * x + k * s(x)
        if pick < 0.3:
            n += 1
    elif kind == "far":
        k = rng.randint(10**8, 10**9)
        x = rng.randint(1000, 10**5) * 10 + 9
        n = x * x + k * s(x)
    elif kind == "twins":
        x1 = rng.randint(1, 10**5) * 1000 + 999
        x2 = x1 + rng.randint(1, 50)
        d = s(x1) - s(x2)
        if d <= 0 or (x2 * x2 - x1 * x1) % d:
            continue
        k = (x2 * x2 - x1 * x1) // d
        n = x1 * x1 + k * s(x1)
    elif kind == "none":
        k = rng.randint(1, 10**9)
        n = 10**18 - rng.randint(0, 10**6)
    if not (1 <= n <= 10**18 and 1 <= k <= 10**9):
        continue
    sheets.append((n, k))
print(len(sheets))
for n, k in sheets:
    print(n, k)
