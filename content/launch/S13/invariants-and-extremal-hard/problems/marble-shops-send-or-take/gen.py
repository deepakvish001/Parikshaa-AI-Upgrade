import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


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


n, top, tree, kind = A[1:5]
have = [rng.randint(0, top) for _ in range(n)]
cost = [rng.randint(1, 100 if n > 9 else 5) for _ in range(n)]
want = have[:]
if kind == "off":
    want[rng.randrange(n)] += 1 if min(want) < top else -1
    want = [min(top, max(0, x)) for x in want]
elif kind == "halves":
    have = [top if i < n // 2 else 0 for i in range(n)]
    want = have[::-1]
elif kind == "free":
    want = [rng.randint(0, top) for _ in range(n)]
else:
    rng.shuffle(want)
if kind == "heavy":
    cost = [1] * n
    for _ in range(max(1, n // 6)):
        cost[rng.randrange(n)] = 100 if n > 9 else 9
elif kind == "same":
    cost = [cost[0]] * n
elif kind == "tail":
    cost = [(100 if n > 9 else 5) if i >= n - n // 3 - 1 else 1 for i in range(n)]
print(n)
if n > 1:
    print(*parents(n, tree))
print(*have)
print(*want)
print(*cost)
