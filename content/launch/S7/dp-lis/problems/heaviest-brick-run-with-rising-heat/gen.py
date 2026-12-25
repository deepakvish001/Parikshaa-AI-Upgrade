import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


# Args: seed n top kind. kind: up, any, small, rich, heavy, blocks, down, spike.

def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
if kind == "rich":  # long rising chain of full weights: the total passes 32 bits
    print(n)
    print(*range(1, n + 1))
    print(*[10**9 - rng.randint(0, 9) for _ in range(n)])
elif kind == "heavy":  # one very heavy late order against a long light chain
    print(n)
    print(*(list(range(2, n + 1)) + [1]))
    print(*([1] * (n - 1) + [10**9]))
elif kind == "blocks":  # many orders of one heat: only one of each may be taken
    print(n)
    s = rng.randint(20, 60)
    print(*[i // s + 1 for i in range(n)])
    print(*arr(n, 1, 10**9))
elif kind == "down":  # heat only falls: the answer is the single heaviest order
    print(n)
    print(*range(n, 0, -1))
    print(*arr(n, 1, 10**9))
elif kind == "spike":  # a hot light order early must not block the chain
    print(n)
    h = list(range(1, n + 1))
    b = [1000] * n
    for i in range(0, n, 50):
        h[i], b[i] = 10**9, 1
    print(*h)
    print(*b)
else:
    print(n)
    if kind == "up":
        print(*range(1, n + 1))
    else:
        print(*arr(n, 1, top))
    print(*arr(n, 1, 10**9 if kind != "small" else 20))
