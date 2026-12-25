import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, n, k, kind = A[1], A[2], A[3], A[4]
full = (1 << m) - 1
if kind == "same":
    c = rng.randint(0, full)
    code = [c] * n
elif kind == "two":
    pair = [rng.randint(0, full), rng.randint(0, full)]
    code = [rng.choice(pair) for _ in range(n)]
elif kind == "top":
    code = [full] * n
elif kind == "bits":
    code = [1 << rng.randrange(m) for _ in range(n)]
elif kind == "all":
    code = [i & full for i in range(n)]
    rng.shuffle(code)
elif kind == "skew":
    code = [rng.randint(0, full) if rng.random() < 0.3 else 0 for _ in range(n)]
else:
    code = arr(n, 0, full)
print(m, n, k)
print(*code)
