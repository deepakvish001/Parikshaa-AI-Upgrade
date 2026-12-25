import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, top, kind = A[1:5]


def flat():
    if C % 2 == 0:
        return [list("LR" * (C // 2)) for _ in range(R)]
    return [list(("U" if i % 2 == 0 else "D") * C) for i in range(R)]


def shake(f, steps):
    for _ in range(steps):
        i, j = rng.randint(0, R - 2), rng.randint(0, C - 2)
        a, b = f[i], f[i + 1]
        if a[j] == "L" and a[j + 1] == "R" and b[j] == "L" and b[j + 1] == "R":
            a[j] = a[j + 1] = "U"
            b[j] = b[j + 1] = "D"
        elif a[j] == "U" and a[j + 1] == "U":
            a[j] = b[j] = "L"
            a[j + 1] = b[j + 1] = "R"
    return f


def rings(first):
    f = [[""] * C for _ in range(R)]
    for k in range((min(R, C) + 1) // 2):
        t, l, b, r = k, k, R - 1 - k, C - 1 - k
        if t == b:
            ring = [(t, j) for j in range(l, r + 1)]
        elif l == r:
            ring = [(i, l) for i in range(t, b + 1)]
        else:
            ring = [(t, j) for j in range(l, r)] + [(i, r) for i in range(t, b)]
            ring += [(b, j) for j in range(r, l, -1)] + [(i, l) for i in range(b, t, -1)]
            if first:
                ring = ring[1:] + ring[:1]
        for x, y in zip(ring[::2], ring[1::2]):
            (i, j), (p, q) = sorted((x, y))
            f[i][j], f[p][q] = ("L", "R") if i == p else ("U", "D")
    return f


def stand():
    if R % 2 == 0:
        return [list(("U" if i % 2 == 0 else "D") * C) for i in range(R)]
    return flat()


many = min(12 * R * C, 500000)
if kind == "rings":
    f, g = rings(0), rings(1)
elif kind == "ringback":
    f, g = rings(1), rings(0)
elif kind == "ringflat":
    f, g = rings(0), flat()
elif kind == "ringnear":
    f = rings(0)
    g = shake(rings(0), R * C)
elif kind == "ringrandom":
    f, g = rings(1), shake(flat(), many)
elif kind == "flatstand":
    f, g = flat(), stand()
elif kind == "same":
    f = shake(flat(), many)
    g = f
elif kind == "near":
    f = shake(flat(), many)
    g = shake([row[:] for row in f], 3)
else:
    f, g = shake(flat(), many), shake(stand(), many)
low = top if kind in ("rings", "ringback") and R * C > 5000 else 1
print(R, C)
for x in (f, g):
    for row in x:
        print("".join(row))
for _ in range(R - 1):
    print(*[rng.randint(max(1, low - 9), top) for _ in range(C - 1)])
