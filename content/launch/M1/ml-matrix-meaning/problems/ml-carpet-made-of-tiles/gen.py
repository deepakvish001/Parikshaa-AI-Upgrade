import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, R, C, size, k, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]


def num():
    if kind == "big":
        return str(rng.randint(-99, 99))
    if kind == "dense":
        return str(rng.randint(-9, 9))
    return rng.choice([str(rng.randint(-9, 9)), "%.1f" % rng.uniform(-9, 9), "%.2f" % rng.uniform(-100, 100)])


for _ in range(t):
    fixed = kind in ("big", "dense")
    r, c, q = (R, C, k) if fixed else (rng.randint(1, R), rng.randint(1, C), rng.randint(1, k))
    if kind == "big":
        heights, widths = [size] * r, [size] * c
        for x in (heights, widths):
            for a in range(0, len(x) - 1, 2):
                x[a] += 20
                x[a + 1] -= 20
    elif kind == "dense":
        heights, widths = [size + (a % 3) for a in range(r)], [size + (a % 2) for a in range(c)]
    else:
        choices = rng.sample(range(1, size + 1), min(2, size))
        heights, widths = [rng.choice(choices) for _ in range(r)], [rng.choice(choices) for _ in range(c)]
    tiles = []
    for i in range(r):
        for j in range(c):
            same = heights[i] == widths[j]
            if kind == "big":
                if same and (i == j or rng.random() < 0.005):
                    tiles.append((i, j, "plain"))
                elif heights[i] < size and widths[j] < size and i == 1 and j == 3:
                    tiles.append((i, j, "full"))
            elif kind == "dense" or rng.random() < (0.3 if kind == "thin" else 0.7):
                tiles.append((i, j, "plain" if same and kind != "dense" and rng.random() < 0.6 else "full"))
    rng.shuffle(tiles)
    out += ["%d %d %d %d" % (r, c, q, len(tiles)), " ".join(map(str, heights)), " ".join(map(str, widths))]
    out += [" ".join(num() for _ in range(q)) for _ in range(sum(widths))]
    for i, j, what in tiles:
        if what == "plain":
            out.append("%d %d plain %s" % (i, j, rng.choice(["1", "-1", "0.5", num()])))
        else:
            out.append("%d %d full" % (i, j))
            out += [" ".join(num() for _ in range(widths[j])) for _ in range(heights[i])]
print("\n".join(out))
