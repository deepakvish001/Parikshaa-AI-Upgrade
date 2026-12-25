import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 2 * 10**9
if kind == "small":
    h = [rng.randint(0, 6) for _ in range(n)]
elif kind == "equal":
    h = [rng.choice([0, 5, top])] * n
elif kind == "tall":
    h = [rng.randint(top // 2, top) for _ in range(n)]
elif kind == "rise":
    h = sorted(rng.randint(0, top) for _ in range(n))
    if rng.random() < 0.5:
        h.reverse()
elif kind == "half":
    big = rng.randint(10, top // 2)
    h = [rng.choice([big, big, 2 * big, 0, big - 1]) for _ in range(n)]
elif kind == "peak":
    h = [rng.randint(0, top // 3) for _ in range(n)]
    h[n // 2] = rng.randint(top // 3, top * 2 // 3)
else:
    h = [rng.randint(0, top) for _ in range(n)]
print(n)
print(*h)
