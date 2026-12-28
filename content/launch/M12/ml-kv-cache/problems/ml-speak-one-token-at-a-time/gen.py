import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def rows(r, c, top, places):
    return [" ".join("%.*f" % (places, rng.uniform(-top, top)) for _ in range(c)) for _ in range(r)]


for _ in range(t):
    big = kind in ("ones", "blocks", "prompt")
    size = n if big else rng.randint(1, n)
    d, k, m = rng.randint(1, 8), rng.randint(1, 8), rng.randint(1, 5)
    if big:
        d, k, m = 8, 6, 4
    if kind == "ones":
        sizes = [1] * size
    elif kind == "prompt":
        sizes = [size - 20] + [1] * 20
    else:
        sizes, left = [], size
        while left:
            s = min(left, rng.randint(1, 60 if big else rng.choice([1, 3, 6])))
            sizes.append(s)
            left -= s
    top = 40 if kind == "huge" else 1.2
    out.append("%d %d %d %d %d" % (size, d, k, m, len(sizes)))
    out.append(" ".join(map(str, sizes)))
    out += rows(d, k, top, 2) + rows(d, k, top, 2) + rows(d, m, 5, 2) + rows(size, d, top, 2)
print("\n".join(out))
