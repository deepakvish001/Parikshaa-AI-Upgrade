import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


# Args: seed n top d kind. kind: up, any, exact, close, lower, late, equal.

def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, d, kind = A[1], A[2], A[3], A[4]
if kind == "exact":  # steps of exactly d, with planks one short between them
    print(n, d)
    a = []
    for i in range(n // 2):
        a += [1 + i * d, (i + 1) * d]
    a += [1] * (n - len(a))
    print(*a)
elif kind == "close":  # lengths rise by 1: taking any longer plank is wrong
    print(n, d)
    print(*range(1, n + 1))
elif kind == "lower":  # shorter planks that must not replace an end without a check
    print(n, d)
    a, x = [], 1
    while len(a) < n:
        a += [x + d, x + 1, x + 2 * d, x + d + 1]
        x += 2 * d
    print(*a[:n])
elif kind == "late":  # a long first plank, then the real run far below it
    print(n, d)
    print(*([10**9] + [1 + i * d for i in range(n - 1)]))
elif kind == "equal":  # one length repeated: only one plank fits
    print(n, d)
    print(*[top] * n)
else:
    print(n, d)
    if kind == "up":
        print(*range(1, n + 1))
    else:
        print(*arr(n, 1, top))
