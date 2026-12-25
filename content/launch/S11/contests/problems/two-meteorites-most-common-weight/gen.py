import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
S = 400000
if kind == "small":
    a = [rng.randint(1, 4) for _ in range(n)]
elif kind == "mixed":
    a = [rng.randint(1, max(2, n)) for _ in range(n)]
elif kind == "equal":
    a = [S // n] * n
elif kind == "distinct":
    a = list(range(1, n + 1))
    rng.shuffle(a)
elif kind == "powers":
    a = [2 ** rng.randint(0, 8) for _ in range(n)]
elif kind == "two":
    a = [1] * (n // 2) + [2] * (n - n // 2)
    rng.shuffle(a)
elif kind == "three":
    a = [1] * (n // 3) + [2] * (n // 3) + [3] * (n - 2 * (n // 3))
    rng.shuffle(a)
elif kind == "wide":
    d = 890
    a = list(range(1, d + 1))
    a += [1] * min(n - d, S - sum(a))
    rng.shuffle(a)
elif kind == "tiny":
    a = [1] * (n - 1) + [S - (n - 1)]
    rng.shuffle(a)
else:
    a = [1] * n
print(len(a))
print(*a)
