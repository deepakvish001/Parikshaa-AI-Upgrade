import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
big = 10**9
if mode == "small":
    a = arr(n, -5, 5)
    while sum(a) <= 0:
        i = rng.randrange(n)
        a[i] = min(5, a[i] + rng.randint(1, 4))
elif mode == "any":
    a = arr(n, -5, 5)
    if sum(a) > 0:
        a[0] -= sum(a) - rng.randint(-2, 0)
elif mode == "one":
    a = arr(n, -5, 5)
    a[rng.randrange(n)] += 1 - sum(a)
elif mode == "zero":
    a = arr(n - 1, -5, 5)
    a.append(-sum(a))
elif mode == "still":
    a = arr(n, 0, 3)
elif mode == "allzero":
    a = [0] * n
elif mode == "peak":
    h = n // 2
    a = [big] * h + [-big] * h + [0] * (n - 2 * h)
    a[-1] += 1
elif mode == "valley":
    h = n // 2
    a = [-big] * h + [big] * h + [0] * (n - 2 * h)
    a[rng.randrange(h)] += 1
elif mode == "alt":
    a = [big if i % 2 == 0 else -big for i in range(n)]
    extra = sum(a) - 1
    a[0 if extra > 0 else 1] -= extra
elif mode == "wide":
    a = arr(n, -big, big)
    i = 0
    while sum(a) <= 0:
        a[i] = big
        i += 1
elif mode == "minus":
    a = arr(n, -big, big)
    total = sum(a)
    i = 0
    while total > 0:
        total += -big - a[i]
        a[i] = -big
        i += 1
elif mode == "rich":
    a = [big] * n
    for _ in range(max(1, n // 3)):
        a[rng.randrange(n)] = -big
else:
    a = arr(n, -big, big)
print(n)
print(*a)
