import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**6
if kind == "tiny":
    a = arr(n, 0, 3); b = arr(n, 0, 3)
elif kind == "random":
    a = arr(n, 0, top); b = arr(n, 0, top)
elif kind == "nudge":
    a = arr(n, 0, max(2, n // 2)); b = [max(0, x + rng.choice([0, 0, 0, 1, -1])) for x in a]
elif kind == "same":
    a = arr(n, 0, 5); b = a[:]
elif kind == "shift":
    a = arr(n, 0, 20); b = [x + 7 for x in a]
elif kind == "flat":
    a = [rng.randint(0, 3)] * n; b = [rng.randint(0, 3)] * n
elif kind == "merge":
    a = arr(n, 0, top); b = [x // 1000 for x in a]
elif kind == "reverse":
    a = sorted(arr(n, 0, top)); b = a[::-1]
elif kind == "onetop":
    a = arr(n, 0, top - 1); b = a[:]
    b[min(range(n), key=lambda i: a[i])] = top
else:
    a = arr(n, 0, 2); b = [top - x for x in a]
print(n)
print(*a)
print(*b)
