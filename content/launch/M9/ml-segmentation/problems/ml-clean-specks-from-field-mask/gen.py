import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, side, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        H = side
        W = 390000 // t // side
        h, w = 15, 13
    else:
        H, W = rng.randint(1, side), rng.randint(1, side + 3)
        h, w = rng.randint(1, 3), rng.randint(1, 4)
        if kind == "wide":
            h, w = rng.randint(1, 9), rng.randint(1, 15)
    a, b = rng.randrange(h), rng.randrange(w)
    edge = rng.randint(0, 1)
    if kind == "inside":
        edge = 0
    steps = {"open": "ED", "close": "DE"}.get(kind) or "".join(rng.choice("ED") for _ in range(rng.randint(1, 4)))
    if kind == "full":
        steps = rng.choice(["EDDE", "DEED"])
    fill = {"D": 0.2, "E": 0.85}[steps[0]]
    if kind == "full":
        fill = 0.01 if steps[0] == "D" else 0.997
    if kind == "wide":
        fill = 0.05 if steps[0] == "D" else 0.95
    mask = ["".join("1" if rng.random() < fill else "0" for _ in range(W)) for _ in range(H)]
    thick = 0.3 if kind == "wide" else 0.6
    element = [[1 if rng.random() < thick else 0 for _ in range(w)] for _ in range(h)]
    if not any(map(any, element)):
        element[rng.randrange(h)][rng.randrange(w)] = 1
    out.append("%d %d %d %d %d %d %d %s" % (H, W, h, w, a, b, edge, steps))
    out += mask + ["".join(map(str, row)) for row in element]
print("\n".join(out))
