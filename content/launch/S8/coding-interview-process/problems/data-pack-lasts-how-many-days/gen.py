import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed n q top mode
# mix | big (large uses and packs) | exact (long runs that use the pack to the last MB, or 1 MB short)
# zero (day l itself does not fit) | past (the pack outlasts the forecast)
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
    if mode == "exact":
        l = rng.randint(1, n // 10)
        r = rng.randint(n // 2, n)
        print(l, total[r] - total[l - 1] - rng.randint(0, 1))
    elif mode == "zero":
        print(l, rng.choice([0, used[l - 1] - 1]))
    elif mode == "past":
        print(l, total[n] - total[l - 1] + rng.choice([0, 1, 10**10]))
    elif mode == "big":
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
