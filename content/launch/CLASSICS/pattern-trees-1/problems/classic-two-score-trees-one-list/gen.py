import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
shape, mix = kind.split("-")


def preorder(keys, how):
    out, todo, turn = [], [(0, len(keys))], 0
    while todo:
        lo, hi = todo.pop()
        if lo >= hi:
            continue
        if how == "up":
            r = lo
        elif how == "down":
            r = hi - 1
        elif how == "zig":
            r = lo if turn % 2 == 0 else hi - 1
        elif how == "mid":
            r = (lo + hi) // 2
        else:
            r = rng.randrange(lo, hi)
        turn += 1
        out.append(keys[r])
        todo.append((r + 1, hi))
        todo.append((lo, r))
    return out


if mix == "apart":
    pool = sorted(rng.sample(range(-10**6, 10**6 + 1), n + m))
    a, b = pool[:n], pool[n:]
    if rng.randrange(2):
        a, b = pool[m:], pool[:m]
elif mix == "shared":
    span = max(n, m) + max(2, max(n, m) // 10)
    a = sorted(rng.sample(range(-(span // 2), span - span // 2), n))
    b = sorted(rng.sample(range(-(span // 2), span - span // 2), m))
elif mix == "same":
    pool = sorted(rng.sample(range(-10**6, 10**6 + 1), max(n, m)))
    a, b = pool[:n], pool[:m]
elif mix == "weave":
    a = [2 * i for i in range(n)]
    b = [2 * i + 1 for i in range(m)]
elif mix == "ends":
    a = sorted(rng.sample(range(-10**6 + 1, 10**6), max(0, n - 2)) + [-10**6, 10**6][:n])
    b = sorted(rng.sample(range(-10**6 + 1, 10**6), max(0, m - 2)) + [-10**6, 10**6][:m])
else:
    a = sorted(rng.sample(range(-10**6, 10**6 + 1), n))
    b = sorted(rng.sample(range(-10**6, 10**6 + 1), m))
shapes = shape.split("+")
for keys, how in ((a, shapes[0]), (b, shapes[-1])):
    print(len(keys))
    if keys:
        print(*preorder(keys, how))
