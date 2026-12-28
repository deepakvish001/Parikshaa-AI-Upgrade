import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, w, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def put(rows, cols, top):
    for _ in range(rows):
        out.append(" ".join("%.2f" % rng.uniform(-top, top) for _ in range(cols)))


for _ in range(t):
    full = kind.startswith("full")
    a, b = (n, d) if full else (rng.randint(1, n), rng.randint(1, d))
    c = w if full else rng.randint(1, w)
    pattern = "".join(rng.choice("SA") for _ in range(rng.randint(1, 6)))
    if kind == "short":
        pattern, c = "SA", a + rng.randint(0, 3)
    if kind.endswith("alla"):
        pattern = "AAAAAA" if full else "AA"
    if kind == "alls":
        pattern = "S" * rng.randint(2, 6)
    if kind == "full-mix":
        pattern = "SASASA"
    out.append("%d %d %d %s" % (a, b, c, pattern))
    top = 2 if kind == "sharp" else 1
    for letter in pattern:
        if letter == "S":
            put(1, b, 1)
            put(2, b, top)
        else:
            put(3 * b, b, top)
    put(a, b, rng.choice([1, 10, 100]))
print("\n".join(out))
