import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def rows(r, c, top):
    return [" ".join("%.2f" % rng.uniform(-top, top) for _ in range(c)) for _ in range(r)]


for _ in range(t):
    full = kind in ("ones", "blocks", "prompt")
    size = n if full else rng.randint(1, n)
    w, d, k, m = rng.randint(1, 12), rng.choice([2, 4, 6, 8]), rng.randint(1, 8), rng.randint(1, 5)
    if full:
        w, d, k, m = 50, 8, 6, 4
    if kind == "ones":
        sizes = [1] * size
    elif kind == "prompt":
        sizes = [size // 2, size - size // 2]
    else:
        sizes, left = [], size
        while left:
            s = min(left, rng.randint(1, 60 if full else rng.choice([1, 3, 6])))
            sizes.append(s)
            left -= s
    top = 10 if kind == "huge" else 1
    out.append("%d %d %d %d %d %d" % (size, w, d, k, m, len(sizes)))
    out.append(" ".join(map(str, sizes)))
    out.append(" ".join(str(rng.randrange(w)) for _ in range(size)))
    out += rows(w, d, top) + rows(d, k, top) + rows(d, k, top) + rows(d, m, 5)
print("\n".join(out))
