import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, H, T, d, m, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    full = kind in ("whole", "steps", "chat")
    h = H if full else rng.randint(1, H)
    n = T if full else rng.randint(1, T)
    dd = d if full else 2 * rng.randint(1, d // 2)
    mm = m if full else rng.randint(1, m)
    base = 10000 if full else rng.choice([2, 10, 100, 10000, 100000])
    sizes, left = [], n
    while left:
        if kind == "whole":
            s = left
        elif kind == "steps":
            s = 1
        elif kind == "chat" and not sizes:
            s = max(1, left // 2)
        else:
            s = rng.randint(1, min(left, 7 if kind == "chat" else 4))
        sizes.append(s)
        left -= s
    big = 60 if kind == "big" else 2
    out += ["%d %d %d %d %d %d" % (h, n, dd, mm, base, len(sizes)), " ".join(map(str, sizes))]
    for _ in range(h * n):
        row = ["%.2f" % rng.uniform(-big, big) for _ in range(2 * dd)] + ["%.2f" % rng.uniform(-9, 9) for _ in range(mm)]
        out.append(" ".join(row))
print("\n".join(out))
