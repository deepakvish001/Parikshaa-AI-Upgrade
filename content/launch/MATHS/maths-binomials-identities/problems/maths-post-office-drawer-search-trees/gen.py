import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "valid" or kind == "noise":
    n = rng.randint(1, A[2])
    if kind == "valid":
        order = list(range(1, n + 1))
        rng.shuffle(order)
        x = rng.randint(1, n)
        lo, hi, path = 0, n + 1, []
        for key in order:
            if lo < key < hi:
                path.append(key)
                if key == x:
                    break
                if x < key:
                    hi = key
                else:
                    lo = key
        if len(path) > 1 and rng.random() < 0.2:
            i = rng.randrange(len(path) - 1)
            path[i], path[i + 1] = path[i + 1], path[i]
    else:
        path = rng.sample(range(1, n + 1), rng.randint(1, min(n, 4)))
else:
    n = A[2]
    if kind == "root":
        path = [rng.randint(n // 3, 2 * n // 3)]
    elif kind == "zigzag" or kind == "late":
        lo, hi, path = 1, n, []
        for i in range(50000):
            if i % 2 == 0:
                path.append(lo)
                lo += rng.randint(1, 4)
            else:
                path.append(hi)
                hi -= rng.randint(1, 4)
        if kind == "late":
            path[-1] = 1 if path[-1] != 1 else 2
            if path[-1] in path[:-1]:
                path[-1] = n if n not in path[:-1] else 2
    else:
        x = rng.randint(1, n)
        lo, hi, path = 0, n + 1, []
        while True:
            key = (lo + hi) // 2
            path.append(key)
            if key == x:
                break
            if x < key:
                hi = key
            else:
                lo = key
print(n, len(path))
print(*path)
