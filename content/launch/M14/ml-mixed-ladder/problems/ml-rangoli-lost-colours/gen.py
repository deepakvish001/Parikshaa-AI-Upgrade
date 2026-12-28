import math
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
TURN = 2 * math.pi


def rangoli(size, rings):
    span = 90000 if kind == "far" else 40
    px, py = round(rng.uniform(-span, span), 3), round(rng.uniform(-span, span), 3)
    big = rng.choice([4, 10, 60])
    c = rng.randint(2, 4)
    if rings:
        k = rng.randint(4, 5)
        edges = [0.0] + [math.sqrt((j + rng.uniform(-0.15, 0.15)) / k) for j in range(1, k)] + [1.0]
    else:
        k = c * rng.choice([x for x in range(2, 7) if 8 <= x * c <= 12])
        shift = rng.random() / k
        edges = [shift + j / k for j in range(k + 1)]

    def dot():
        r, a = math.sqrt(rng.uniform(0.01, 1)), rng.uniform(0, TURN)
        x, y = round(px + big * r * math.cos(a), 3), round(py + big * r * math.sin(a), 3)
        v = math.hypot(x - px, y - py) / big if rings else (math.atan2(y - py, x - px) / TURN - shift) % 1.0 + shift
        z = min(k - 1, sum(1 for e in edges[1:] if v > e))
        return x, y, v, z

    known = [dot() for _ in range(size)]
    if any(sum(1 for q in known if q[3] == z) < 4 for z in range(k)):
        return None
    line = sorted((q[2], q[3]) for q in known)
    asked = []
    while len(asked) < m:
        x, y, v, z = dot()
        edge = 0.1 * (edges[z + 1] - edges[z])
        if (z > 0 or not rings) and v - edges[z] < edge or (z < k - 1 or not rings) and edges[z + 1] - v < edge:
            continue
        # the known dots next to it, on both sides, lie in its own ring or petal: its colour is settled
        low = [w for w in line if w[0] <= v][-1:] or ([] if rings else line[-1:])
        high = [w for w in line if w[0] >= v][:1] or ([] if rings else line[:1])
        if all(w[1] == z for w in low + high):
            asked.append((x, y))
    rows = ["%d %d %.3f %.3f" % (size, m, px, py)]
    rows += ["%.3f %.3f %d" % (x, y, z % c) for x, y, _, z in known]
    return rows + ["%.3f %.3f" % q for q in asked]


out = [str(t)]
for i in range(t):
    rings = kind == "rings" or (kind in ("mix", "far") and i % 2 == 0)
    made = None
    while made is None:
        made = rangoli(rng.randint(min(70, n), n) if rings else rng.randint(min(110, n), n), rings)
    out += made
print("\n".join(out))
