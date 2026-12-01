# Args: seed q maxx mode. Prints one test: q operations on points 0..maxx.
#   C l r   close [l, r)      O l r   open [l, r)      Q p   which closed stretch holds p
# Modes:
#   random  any mix of operations
#   split   many short closures, then opens inside long closures (stretches split in two)
#   edges   operations and questions exactly at the ends of existing stretches
#   grow    mostly closures (many stretches), then a few huge opens and questions
#   churn   long closures and long opens one after another (many stretches swallowed and cut)
#   mix     each operation picks one of the shapes above
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxx = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
pts = []  # end points used so far, to aim at edges


def rnd_seg(maxlen):
    l = rng.randint(0, maxx - 1)
    return l, min(maxx, l + rng.randint(1, max(1, maxlen)))


def edge_point():
    return rng.choice(pts) if pts and rng.random() < 0.8 else rng.randint(0, maxx)


ops = []
for k in range(q):
    m = rng.choice(["random", "split", "edges", "grow", "churn"]) if mode == "mix" else mode
    t = rng.random()
    if m == "split":
        if t < 0.15:
            op = ("Q", edge_point())
        elif t < 0.55:
            ops.append(("C",) + rnd_seg(max(1, maxx // 10)))
            pts.extend(ops[-1][1:])
            continue
        else:
            l, r = rnd_seg(max(1, maxx // 200))
            op = ("O", l, r)
    elif m == "edges":
        if t < 0.35:
            op = ("Q", edge_point())
        else:
            a = edge_point()
            b = edge_point()
            if a == b:
                b = min(maxx, a + 1) if a < maxx else a
                a = b - 1
            l, r = min(a, b), max(a, b)
            op = ("C" if rng.random() < 0.6 else "O", l, r)
    elif m == "grow":
        if k < q * 9 // 10:
            op = ("C",) + rnd_seg(max(1, maxx // max(1, 4 * q))) if t < 0.85 else ("Q", rng.randint(0, maxx))
        else:
            op = ("O",) + rnd_seg(maxx) if t < 0.5 else ("Q", rng.randint(0, maxx))
    elif m == "churn":
        if t < 0.2:
            op = ("Q", edge_point())
        else:
            op = ("C" if t < 0.6 else "O",) + rnd_seg(maxx // 3 + 1)
    else:
        if t < 0.3:
            op = ("Q", rng.randint(0, maxx))
        else:
            op = ("C" if t < 0.7 else "O",) + rnd_seg(maxx // 6 + 1)
    ops.append(op)
    if op[0] != "Q":
        pts.extend(op[1:])
print(q)
print("\n".join(" ".join(map(str, o)) for o in ops))
