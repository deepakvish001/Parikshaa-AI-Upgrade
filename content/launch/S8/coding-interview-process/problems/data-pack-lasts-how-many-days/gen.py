import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, mode = A[1], A[2], A[3], A[4]
if mode == "big":
    used = arr(n, top - 100, top)
else:
    used = arr(n, 1, top)
print(n, q)
print(*used)
total = [0]
for u in used:
    total.append(total[-1] + u)
for _ in range(q):
    l = rng.randint(1, n)
    if mode == "big":
        print(rng.randint(1, 10), rng.randint(9 * 10**10, 10**11))
    else:
        kind = rng.randint(0, 2)
        r = rng.randint(l, n)
        if kind == 0:
            print(l, total[r] - total[l - 1])
        elif kind == 1:
            print(l, total[r] - total[l - 1] - 1)
        else:
            print(l, rng.randint(0, total[n] + 5))
