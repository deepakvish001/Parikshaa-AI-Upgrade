import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


seed, t, n0, a0, b0, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def turn(n, s):
    return [(i + s) % n for i in range(n)]


for _ in range(t):
    full = kind.startswith("full")
    n = n0 if full else rng.randint(1, n0)
    a, b = (a0, b0) if full else (rng.randint(1, a0), rng.randint(1, b0))
    way = kind if kind not in ("mix", "fullmix") else rng.choice(["any", "ring", "mirror", "blocks", "zigzag", "none"])
    if way in ("any", "fullany"):
        moves = [perm(n) for _ in range(rng.randint(1, 3))]
        low = min(min(m) for m in moves)
        moves = [[v - low for v in m] for m in moves]
    elif way in ("ring", "fullring"):
        moves = [turn(n, rng.randint(1, n))]
    elif way == "mirror":
        moves = [turn(n, 1), [n - 1 - i for i in range(n)]]
    elif way == "blocks":
        cut = rng.randint(1, n)
        moves = [[(i + 1) % cut if i < cut else i for i in range(n)], [i if i < cut else cut + (i - cut + 1) % (n - cut) for i in range(n)]]
    elif way in ("zigzag", "fullzigzag"):
        def swaps(first):
            m = list(range(n))
            for i in range(first, n - 1, 2):
                m[i], m[i + 1] = i + 1, i
            return m
        moves = [swaps(0), swaps(1)]
        if rng.random() < 0.5:
            moves.append([n - 1 - i for i in range(n)])
    else:
        moves = []
    out.append("%d %d %d %d" % (n, a, b, len(moves)))
    out += [" ".join(map(str, m)) for m in moves]
    top = 99 if full else rng.choice([3, 20, 99])
    out += [" ".join(str(rng.randint(-top, top)) for _ in range(n * b)) for _ in range(n * a)]
    out.append(" ".join(str(rng.randint(-9, 9)) for _ in range(n * b)))
print("\n".join(out))
