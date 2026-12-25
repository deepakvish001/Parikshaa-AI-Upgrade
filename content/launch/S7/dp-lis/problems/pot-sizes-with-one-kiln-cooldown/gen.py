import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


# Args: seed n top kind. kind: up, two, any, three, plateau, dips, down.

def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
if kind == "three":  # three rising blocks: only one cool-down is allowed
    print(n)
    k = n // 3
    print(*(list(range(1, k + 1)) * 2 + list(range(1, n - 2 * k + 1))))
elif kind == "plateau":  # equal sizes in two blocks: rising must stay strict
    print(n)
    s = rng.randint(3, 9)
    k = n // 2
    print(*([i // s + 1 for i in range(k)] + [i // s + 1 for i in range(n - k)]))
elif kind == "dips":  # small dips early: cooling at the first fall wastes it
    print(n)
    a = []
    while len(a) < n // 2:
        a += [10, 9]
    a += list(range(100, 100 + n // 4)) + list(range(1, n))
    print(*a[:n])
elif kind == "down":  # sizes only fall: the answer is two
    print(n)
    print(*range(n, 0, -1))
else:
    print(n)
    if kind == "up":
        print(*range(1, n + 1))
    elif kind == "two":
        k = rng.randint(1, n)
        print(*(sorted(arr(k, 1, top)) + sorted(arr(n - k, 1, top))))
    else:
        print(*arr(n, 1, top))
