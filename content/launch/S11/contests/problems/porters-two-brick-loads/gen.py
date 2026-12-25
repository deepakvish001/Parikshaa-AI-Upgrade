import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, hi = A[1], A[2], A[3]
if kind == "equal":
    w = [hi] * n
elif kind == "two":
    w = [rng.choice([1, hi]) for _ in range(n)]
elif kind == "mirror":
    s = hi + 1
    w = []
    for _ in range(n // 2):
        x = rng.randint(1, hi)
        w += [x, s - x]
    rng.shuffle(w)
elif kind == "split":
    w = [hi - rng.randint(0, hi // 10) for _ in range(n // 2)] + [rng.randint(1, max(1, hi // 10)) for _ in range(n // 2)]
    rng.shuffle(w)
elif kind == "onebig":
    w = [rng.randint(1, max(1, hi // 100)) for _ in range(n - 1)] + [hi]
    rng.shuffle(w)
elif kind == "half":
    w = [hi // 2] * (n - 2) + [1, hi - 1]
    rng.shuffle(w)
else:
    w = [rng.randint(1, hi) for _ in range(n)]
print(n)
print(*w)
