import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
top = 10**9
if kind == "equal":
    v = rng.randint(0, 20)
    a = [v] * n
    xs = [rng.choice([v, v - 1 if v else 0, v + 1]) for _ in range(q)]
elif kind == "two":
    a = [rng.choice([2, 15]) for _ in range(n)]
    xs = [rng.randint(0, 18) for _ in range(q)]
elif kind == "above":
    a = arr(n, 0, 20)
    xs = arr(q, 21, 40)
elif kind == "below":
    a = arr(n, 10, 30)
    xs = arr(q, 0, 9)
elif kind == "big":
    a = arr(n, 0, 1000)
    xs = arr(q, top - 1000, top)
elif kind == "tall":
    a = arr(n, top - 1000, top)
    xs = arr(q, 0, 1000)
elif kind == "wide":
    a = arr(n, 0, top)
    xs = arr(q, 0, top)
else:
    a = arr(n, 0, 20)
    xs = [rng.choice(a) if rng.random() < 0.5 else rng.randint(0, 25) for _ in range(q)]
print(n, q)
print(*a)
print(*xs)
