# Args: seed n kind(path|star|binary|deep|random|one|fork|spur|ends) pct
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, kind, pct = A[1], A[2], A[3]

if kind in ("one", "fork", "spur", "ends"):
    jetty = [0] * n
    p, length = parents(n, "path"), arr(n - 1, 1, 10000)
    if kind == "one":  # a single jetty far from spot 1
        jetty[n - 1] = 1
    elif kind == "fork":  # two arms that meet far below spot 1
        k = n // 3
        p = [k if i == 2 * k + 1 else i - 1 for i in range(2, n + 1)]
        jetty[2 * k - 1] = jetty[n - 1] = 1
        jetty[rng.randrange(k)] = 1
    elif kind == "spur":  # a very long arm with no jetty
        k = n // 2
        p = [1 if i == k + 1 else i - 1 for i in range(2, n + 1)]
        length = [10000] * (k - 1) + [1] * (n - k)
        for i in range(k, n, 97):
            jetty[i] = 1
    else:  # longest possible ride, jetties only at the two ends
        length = [10000] * (n - 1)
        jetty[0] = jetty[n - 1] = 1
    print(n)
    print(*jetty)
    print(*p)
    print(*length)
    sys.exit()
print(n)
print(*[1 if rng.randint(1, 100) <= pct else 0 for _ in range(n)])
if n > 1:
    print(*parents(n, kind))
    print(*arr(n - 1, 1, 99 if n > 40 else 9))
