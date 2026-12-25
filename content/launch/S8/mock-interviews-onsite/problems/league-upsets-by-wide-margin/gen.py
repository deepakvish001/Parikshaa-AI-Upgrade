import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed n hi D kind. kind 0 or 2: random; 1: sorted upwards; 3: sorted downwards;
# 4: every rating equal; 5: ratings differ by exact multiples of D; 6: weak half finishes
# above the strong half; 7: almost sorted upwards.
n, hi, D, kind = A[1], A[2], A[3], A[4]
a = arr(n, 1, hi)
if kind == 1:
    a.sort()
elif kind == 3:
    a.sort(reverse=True)
elif kind == 4:
    a = [a[0]] * n
elif kind == 5:
    a = [1 + D * rng.randint(0, 4) for _ in range(n)]
elif kind == 6:
    a = arr(n // 2, 1, 100) + arr(n - n // 2, hi - 100, hi)
elif kind == 7:
    a = sorted(a)
    for i in range(0, n - 1, 2):
        a[i], a[i + 1] = a[i + 1], a[i]
print(n, D)
print(*a)
