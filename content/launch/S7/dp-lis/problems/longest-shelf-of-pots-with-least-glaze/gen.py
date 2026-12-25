import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


# Args: seed n top price kind. kind: up, any, rich, twochains, blocks, down, cheapend, shortcheap.

def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, price, kind = A[1], A[2], A[3], A[4]
if kind == "rich":  # long rising bench with full prices: the cost passes 32 bits
    print(n)
    print(*range(1, n + 1))
    print(*[10**9 - rng.randint(0, 9) for _ in range(n)])
elif kind == "twochains":  # two longest choices of one length: the cheaper must win
    print(n)
    k = n // 2
    print(*(list(range(1, k + 1)) + list(range(1, n - k + 1))))
    x, y = (7, 3) if rng.randrange(2) else (3, 7)
    print(*([x] * k + [y] * (n - k)))
elif kind == "blocks":  # many pots of one size: take the cheapest one of each
    print(n)
    s = rng.randint(20, 60)
    print(*[i // s + 1 for i in range(n)])
    print(*arr(n, 1, price))
elif kind == "down":  # one pot only: the cheapest pot on the bench
    print(n)
    print(*range(n, 0, -1))
    print(*arr(n, 10, price))
elif kind == "cheapend":  # a small cheap-looking end carries a costly chain
    print(n)
    sz, co = [], []
    for i in range(n // 4):
        base = 10 * i
        sz += [base + 1, base + 5, base + 4, base + 8]
        co += [1, 1, price, 1]
    sz += [1] * (n - len(sz))
    co += [price] * (n - len(co))
    print(*sz)
    print(*co)
elif kind == "shortcheap":  # a very cheap short run must lose to a longer costly one
    print(n)
    k = n // 3
    print(*(list(range(1, n - k + 1)) + list(range(1, k + 1))))
    print(*([price] * (n - k) + [1] * k))
else:
    print(n)
    if kind == "up":
        print(*range(1, n + 1))
    else:
        print(*arr(n, 1, top))
    if kind == "up":
        print(*[99999] * n)
    else:
        print(*arr(n, 1, price))
