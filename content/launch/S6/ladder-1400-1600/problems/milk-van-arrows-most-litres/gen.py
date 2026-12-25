import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind, hi = A[1], A[2], A[3]
if kind in ("loop", "pairs", "lollipops", "lone"):
    # anti modes: one loop through every village (all starts tie), many equal loops of two, small loops
    # with long tails whose sums pass 32 bits, and a single rich village beating a very long road
    nxt = [0] * n
    milk = [hi] * n
    if kind == "loop":
        p = perm(n)
        for a, b in zip(p, p[1:] + p[:1]):
            nxt[a - 1] = b
        milk = arr(n, max(1, hi // 2), hi)
    elif kind == "pairs":
        p = perm(n)
        for i in range(0, n - 1, 2):
            a, b = p[i], p[i + 1]
            nxt[a - 1], nxt[b - 1] = b, a
            x = rng.randint(1, hi - 1)
            milk[a - 1], milk[b - 1] = x, hi - x
        if n % 2:
            nxt[p[-1] - 1], milk[p[-1] - 1] = p[-1], 1
    elif kind == "lollipops":
        p = perm(n)
        for s in range(0, n, 1000):
            part = p[s:s + 1000]
            for a, b in zip(part, part[1:]):
                nxt[a - 1] = b
            nxt[part[-1] - 1] = part[max(0, len(part) - 4)]
        milk = arr(n, max(1, hi // 2), hi)
    else:
        nxt = [i + 1 for i in range(1, n)] + [n]
        milk = [1] * n
        rich = rng.randint(n // 2, n - 1)
        nxt[rich - 1] = rich
        milk[rich - 1] = hi
    print(n)
    print(*nxt)
    print(*milk)
    sys.exit()
print(n)
if kind == "rand":
    print(*[rng.randint(1, n) for _ in range(n)])
elif kind == "perm":
    print(*perm(n))
else:
    print(*([i + 1 for i in range(1, n)] + [n]))
print(*arr(n, max(1, hi // 2), hi))
