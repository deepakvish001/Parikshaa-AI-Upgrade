import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


q, hi, kind = A[1], A[2], A[3]
print(q)
values = arr(q, 0, hi)
if kind == "up":
    values.sort()
elif kind == "down":
    values.sort(reverse=True)
print(*values)
