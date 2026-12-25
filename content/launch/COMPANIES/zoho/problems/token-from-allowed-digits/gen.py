import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, kind = A[1], A[2]
if kind == "zero":
    keys = ["0"] + rng.sample("123456789", size - 1)
elif kind == "nozero":
    keys = rng.sample("123456789", min(size, 9))
else:
    keys = rng.sample("0123456789", size)
keys = "".join(sorted(keys))
d = len(keys)
if A[3] == "small":
    k = rng.randint(1, 60)
elif A[3] == "power":
    total = 0
    p = 1
    while total + p * d <= 10**6:
        p *= d
        total += p
        if rng.random() < 0.4:
            break
    k = max(1, total + rng.randint(-1, 1))
elif A[3] == "huge":
    k = rng.randint(9 * 10**17, 10**18)
else:
    total = 0
    p = 1
    while total + p * d <= 10**18:
        p *= d
        total += p
    k = total + rng.randint(0, 1)
print(keys, k)
