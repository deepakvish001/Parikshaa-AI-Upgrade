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


n, m, kind, letters, longest = A[1], A[2], A[3], A[4], A[5]
abc = "abcdefghijklmnopqrstuvwxyz"[:letters]
print(n, m)
if n > 1:
    print(*parents(n, kind))
    print("".join(rng.choice(abc) for _ in range(n - 1)))
for _ in range(m):
    size = rng.randint(1, longest) if longest < 20 else 20
    if m > 4000:
        size = rng.randint(8, 10)
    print("".join(rng.choice(abc) for _ in range(size)))
