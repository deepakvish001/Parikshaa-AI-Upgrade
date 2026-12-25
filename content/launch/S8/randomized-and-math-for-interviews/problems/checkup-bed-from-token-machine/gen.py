import random
import sys

# Args: seed m n r kind
# kind: any  = uniform tokens
#       high = tokens m-1 or m
#       edge = every group is one of 0, limit-1, limit, limit+1, m^k-1 (where those fit)
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, n, r, kind = A[1], A[2], A[3], A[4]
print(m, n, r)
if kind == "edge":
    k, whole = 0, 1
    while whole < n:
        whole *= m
        k += 1
    limit = whole - whole % n
    picks = [v for v in (0, limit - 1, limit, limit + 1, whole - 1) if 0 <= v < whole]
    out = []
    while len(out) < r:
        v = rng.choice(picks)
        out += [v // m ** (k - 1 - i) % m + 1 for i in range(k)]
    print(*out[:r])
elif kind == "high":
    print(*[rng.randint(max(1, m - 1), m) for _ in range(r)])
else:
    print(*arr(r, 1, m))
