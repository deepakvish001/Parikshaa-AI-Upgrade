import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


# Args: seed n top [mode]. mode: rising (sorted), step (scores repeat and climb by
# exactly D), rest (sorted scores with a long rest), ties (very few distinct values).
def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
mode = A[3] if len(A) > 3 else ""
if mode == "step":
    D = rng.randint(5, 9)
    print(n, 1, D)
    print(*[(i // 9) * D for i in range(n)])
elif mode == "rest":
    G = rng.randint(200, 2000)
    print(n, G, 100000)
    print(*sorted(arr(n, 0, top)))
elif mode == "ties":
    print(n, rng.randint(1, 3), 1)
    print(*arr(n, 0, top))
elif mode == "rising":
    print(n, 1, 100000)
    print(*sorted(arr(n, 0, top)))
else:
    print(n, rng.randint(1, max(1, min(n, rng.choice([2, 3, 10])))), rng.randint(1, max(1, top // 2)))
    print(*arr(n, 0, top))
