import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, kind = A[0], A[1], A[2], A[3]


def page(shape):
    n = 1
    for s in shape:
        n *= s
    whole = kind == "full" or rng.random() < 0.5
    return [" ".join(map(str, [len(shape)] + shape)), " ".join(str(rng.randint(-9, 9)) if whole else "%g" % (rng.randint(-90, 90) / 10) for _ in range(n))]


out = [str(t)]
for _ in range(t):
    m, k, p = [rng.randint(1, top) for _ in range(3)]
    if kind == "full":
        m, k, p = rng.choice([(200, 210, 190), (150, 300, 180), (300, 150, 190)]) if t == 1 else [top - rng.randint(0, 3) for _ in range(3)]
    form = {"full": 0, "plain": 0, "row": 1, "column": 2, "dot": 3}.get(kind, rng.randint(0, 3))
    same = 1 if kind == "same" or (kind == "mix" and rng.random() < 0.15) else 0
    if same:
        form = rng.choice([0, 0, 3])
        m = p = k
    sa = [k] if form in (1, 3) else [m, k]
    sb = [k] if form in (2, 3) else [k, p]
    out.append("%d %d" % (rng.choice([0, 0, 1, -2, 5]), same))
    out += page(sa)
    if not same:
        out += page(sb)
    out += page([] if form in (2, 3) else [p])
    out += page(([] if form in (1, 3) else [m]) + ([] if form in (2, 3) else [p]))
print("\n".join(out))
