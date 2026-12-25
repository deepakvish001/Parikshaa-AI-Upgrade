import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, top, kind = A[1], A[2], A[3], A[4]
a = arr(n, 0, top)
odd = [i for i in range(n) if (i // k) % 2 == 1]
if kind == "balanced" and odd:
    x = 0
    for i in odd[:-1]:
        x ^= a[i]
    a[odd[-1]] = x
elif kind == "big":
    a = [rng.randint(top - top // 100, top) for _ in range(n)]
elif kind == "raise":
    # small odd floors under very full even floors
    a = [rng.randint(top // 2, top) if (i // k) % 2 == 0 else rng.randint(0, min(top, 7)) for i in range(n)]
elif kind == "thin":
    a = [rng.randint(0, min(top, 2)) if (i // k) % 2 == 0 else rng.randint(0, top) for i in range(n)]
elif kind == "power":
    a = [0] * n
    if odd:
        a[odd[0]] = top
    for i in range(n):
        if (i // k) % 2 == 0:
            a[i] = top
elif kind == "equal":
    a = [top] * n
elif kind == "high_bit":
    a = [rng.randint(0, 3) for _ in range(n)]
    if odd:
        a[rng.choice(odd)] = top
print(n, k)
print(*a)
