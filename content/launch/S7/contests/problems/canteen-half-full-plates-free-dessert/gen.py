import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, k = A[1], A[2], A[3]
pairs = []
for _ in range(n):
    if kind == "small":
        h = rng.randint(1, 8)
        f = h + rng.randint(1, 8)
    elif kind == "same":
        h, f = 10, 17
    elif kind == "gap":
        h = rng.randint(1, 4)
        f = h + rng.choice([7, 13, 29])
    elif kind == "even":
        h = 2 * rng.randint(1, 20)
        f = h + 2 * rng.randint(1, 20)
    elif kind == "max":
        h = rng.randint(1, 30)
        f = rng.randint(970, 1000)
    else:
        h = rng.randint(1, 500)
        f = h + rng.randint(1, 500)
    pairs.append((h, f))
k = min(k, n)
low = sum(h for h, f in pairs)
high = low + sum(sorted((f - h for h, f in pairs), reverse=True)[:k])
mode = A[4]
if mode == "inside":
    t = rng.randint(low, high)
elif mode == "low":
    t = rng.randint(1, low)
elif mode == "top":
    t = high
elif mode == "over":
    t = high + 1
else:
    t = 200000
print(n, k, max(1, t))
for h, f in pairs:
    print(h, f)
