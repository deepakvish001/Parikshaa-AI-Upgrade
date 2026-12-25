import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, top = A[1], A[2], A[3]
if kind == "random":
    s = arr(n, 1, top)
elif kind == "equal":
    s = [top] * n
elif kind == "up":
    s = sorted(arr(n, 1, top))
elif kind == "down":
    s = sorted(arr(n, 1, top), reverse=True)
elif kind == "nearup":
    s = [max(1, min(top, i + rng.randint(-3, 3))) for i in range(1, n + 1)]
elif kind == "saw":
    s = [1 + i % top for i in range(n)]
elif kind == "comb":
    s = [1 if i % 2 == 0 else top for i in range(n)]
else:
    s = [top] + sorted(arr(n - 1, 1, top))
print(n)
print(*s)
