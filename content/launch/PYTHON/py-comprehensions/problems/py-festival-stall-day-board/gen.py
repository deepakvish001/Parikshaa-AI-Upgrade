import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

d, top, val, kind = A[1], A[2], A[3], A[4]
print(d)
left = 40000
letters = "abcde"
for i in range(d):
    if kind == "long":
        k = left // (d - i)
    elif kind == "empty":
        k = 0
    elif kind == "full":
        k = rng.randint(1, top)
    else:
        k = rng.randint(0, top)
    k = min(k, left)
    left -= k
    print(k)
    for _ in range(k):
        name = "".join(rng.choice(letters) for _ in range(rng.randint(1, 3 if val < 100 else 8)))
        if kind == "same":
            c, x = val, val
        else:
            c, x = rng.randint(0, val), rng.randint(0, val)
        print(name, c, x)
