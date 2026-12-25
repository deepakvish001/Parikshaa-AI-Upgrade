# Args: seed n lo hi | seed mode. Modes: pairs (two good, two bad), valleys (cheap overs at uneven gaps),
# sparse (mostly negative), peaks (very good overs in threes).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    n = 100000
    value = []
    while len(value) < n:
        if A[1] == "pairs":
            value += [rng.randint(5000, 10000), rng.randint(5000, 10000), rng.randint(-10000, -1), rng.randint(-10000, -1)]
        elif A[1] == "valleys":
            value += [rng.randint(8000, 10000) for _ in range(rng.randint(1, 4))] + [rng.randint(1, 50)]
        elif A[1] == "sparse":
            value.append(rng.randint(1, 10000) if rng.random() < 0.25 else rng.randint(-10000, -1))
        else:
            value += [rng.randint(1, 100), 10000, rng.randint(9000, 10000), 10000, rng.randint(1, 100)]
    print(n)
    print(*value[:n])
    sys.exit()


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, lo, hi = A[1], A[2], A[3]
print(n)
print(*arr(n, lo, hi))
