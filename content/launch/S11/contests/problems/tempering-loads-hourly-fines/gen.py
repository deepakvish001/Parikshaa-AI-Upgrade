import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, top, kind = A[1], A[2], A[3], A[4]
if kind == "equal":
    fine = [top] * n
elif kind == "two":
    fine = [rng.choice([1, top]) for _ in range(n)]
elif kind == "powers":
    fine = [min(top, 2 ** rng.randrange(20)) for _ in range(n)]
elif kind == "huge":
    fine = [1] * n
    for _ in range(max(1, n // 20)):
        fine[rng.randrange(n)] = top
else:
    fine = arr(n, 1, top)
    if kind == "up":
        fine.sort()
    if kind == "down":
        fine.sort(reverse=True)
print(n, min(k, n, 30))
print(*fine)
