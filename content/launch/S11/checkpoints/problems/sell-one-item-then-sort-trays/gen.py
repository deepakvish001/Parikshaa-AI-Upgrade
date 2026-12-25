import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def steps(n, lo, up):
    v, out = lo, []
    for _ in range(n):
        out.append(v)
        v += rng.randint(0, up)
    return out


def shake(a, times, reach):
    for _ in range(times):
        i = rng.randrange(len(a))
        j = max(0, min(len(a) - 1, i + rng.randint(-reach, reach)))
        a[i], a[j] = a[j], a[i]


if kind == "random":
    a = [rng.randint(1, 10**9) for _ in range(n)]
elif kind == "few":
    a = [rng.randint(1, 3) for _ in range(n)]
elif kind == "sorted":
    a = steps(n, 1, 2)
elif kind == "distinct":
    a = list(range(1, n + 1))
elif kind == "falling":
    a = list(range(n, 0, -1))
elif kind == "equal":
    a = [7] * n
elif kind == "near":
    a = steps(n, 1, 2)
    shake(a, n // 3 + 1, 2)
elif kind in ("spike", "dip", "both", "twin"):
    a = steps(n, 10, 2)
    shake(a, n // 4, 1)
    big = max(a) + 5
    if kind in ("spike", "both"):
        a[rng.randrange(max(1, n // 4))] = big
    if kind in ("dip", "both"):
        a[n - 1 - rng.randrange(max(1, n // 4))] = 1
    if kind == "twin":
        i = rng.randrange(max(1, n // 2))
        a[i] = big
        a[min(n - 1, i + rng.randint(1, 3))] = big
elif kind == "front":
    # one huge price at the very front of a sorted row
    a = [10**9] + steps(n - 1, 1, 3)
elif kind == "back":
    a = steps(n - 1, 10, 3) + [1]
else:
    a = steps(n, 10, 2)
    shake(a, rng.randint(1, 3), n)
print(n)
print(*a)
