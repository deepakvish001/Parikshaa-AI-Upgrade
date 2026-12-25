import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, hi, kind = A[1:5]
span = n
if kind == "chain":
    # sticks that double again and again: every drop is needed
    a = [min(hi, 1 << (i % 30)) for i in range(n)]
    span = 30
elif kind == "evenchain":
    # doubling even sticks with a few odd ones between
    a = [min(hi // 2 * 2, 2 << (i % 28)) for i in range(n)]
    for _ in range(max(1, n // 25)):
        a[rng.randrange(n)] = 2 * rng.randint(0, 40) + 1
    span = 30
elif kind == "peak":
    a = [rng.randint(1, 3) for _ in range(n)]
    x = hi
    while x > 3:
        a[rng.randrange(n)] = x
        x = x * 10 // rng.randint(19, 21)
elif kind == "oneodd":
    a = [2 * rng.randint(1, max(1, hi // 2)) for _ in range(n)]
    a[rng.randrange(n)] = rng.randint(1, hi) // 2 * 2 + 1 if hi > 3 else 3
    a = [min(x, hi) for x in a]
elif kind == "bigodd":
    # one huge odd stick and small even ones
    a = [2 * rng.randint(1, max(1, hi // 8)) for _ in range(n)]
    for _ in range(max(1, n // 9)):
        a[rng.randrange(n)] = (hi - 1) // 2 * 2 + 1 - 2 * rng.randint(0, 1)
    a = [max(1, x) for x in a]
elif kind == "equal":
    a = [hi] * n
else:
    a = arr(n, 1, hi)
print(n, q)
print(*a)
for j in range(q):
    if kind == "whole":
        l, r = rng.randint(1, 3), n - rng.randint(0, 2)
        l, r = min(l, n), max(min(l, n), r)
    else:
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, span))
    print(l, r)
