import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# args: seed n top [kind]. kind: all = K is n and every sum fits; ties = tiny values, L equals R;
# exact = equal values, only spells of exactly K matches fit; huge = large values of one sign.
n, top = A[1], A[2]
kind = A[3] if len(A) > 3 else ""
if kind == "ties":
    K = rng.randint(n // 2, n)
    L = R = rng.randint(-1, 1)
    print(n, K, L, R)
    print(*arr(n, -top, top))
    sys.exit()
if kind == "exact":
    K = rng.randint(2, 50)
    v = rng.randint(top // 2, top)
    print(n, K, K * v, K * v)
    print(*[v] * n)
    sys.exit()
if kind == "huge":
    sign = rng.choice([-1, 1]) if A[0] % 2 else 1
    K = n
    L, R = sorted([sign * (n // 3) * top, sign * n * top])
    print(n, K, L, R)
    print(*[sign * x for x in arr(n, top - 5, top)])
    sys.exit()
if kind == "all":
    K, L, R = n, -(10**14), 10**14
else:
    K = rng.randint(1, n)
    a, b = rng.randint(-2 * top, 2 * top), rng.randint(-2 * top, 2 * top)
    L, R = min(a, b), max(a, b)
print(n, K, L, R)
print(*arr(n, -top, top))
