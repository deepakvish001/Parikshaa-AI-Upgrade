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


n, kind = A[1], A[2]
if kind == "cater":
    up = [i - 1 if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
elif kind == "comb":
    h = max(2, int(n ** 0.5))
    up = [i - 1 if i <= h or (i - 1) % h else (i - 1) // h for i in range(2, n + 1)]
elif kind == "legs":
    legs = max(2, int(n ** 0.5))
    up = [1 if i <= legs + 1 else i - legs for i in range(2, n + 1)]
elif kind == "broom":
    h = n // 2
    up = [i - 1 if i <= h else rng.randint(max(1, h - 3), h) for i in range(2, n + 1)]
elif kind == "two":
    # two long lines that meet at the mouth
    up = [max(1, i - 2) for i in range(2, n + 1)]
elif kind == "pairs":
    # a line, and at each of its chambers a side line of two or three chambers
    up, last, i = [], 1, 2
    while i <= n:
        up.append(last)
        spine = i
        i += 1
        at = spine
        for _ in range(rng.randint(2, 3)):
            if i <= n:
                up.append(at)
                at = i
                i += 1
        last = spine
elif kind == "three":
    up = [(i + 1) // 3 for i in range(2, n + 1)]
elif kind == "logs":
    # side lines that get longer towards the mouth
    up, i, spine, length = [], 2, 1, n // 4
    while i <= n:
        at = spine
        for _ in range(max(1, length)):
            if i <= n:
                up.append(at)
                at = i
                i += 1
        if i <= n:
            up.append(spine)
            spine = i
            i += 1
        length = length * 3 // 4
else:
    up = parents(n, kind)
print(n)
print(*up)
