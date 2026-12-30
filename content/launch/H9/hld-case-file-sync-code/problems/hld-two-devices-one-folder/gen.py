import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, nl, nf, nb, kind = A[0], A[1], A[2], A[3], A[4], A[5]
laptops = [f"L{i + 1}" for i in range(nl)]
names = [f"plot{i + 1}" for i in range(nf)]
if kind == "copies":
    names += [f"{x}~{l}~1" for x in names[:2] for l in laptops]
blocks = [f"b{i}" for i in range(nb)]
out = []
while len(out) < n:
    l, r = rng.choice(laptops), rng.random()
    if kind == "rare" and r < 0.45 and rng.random() < 0.7:
        r = 0.9
    if r < (0.25 if kind == "lossy" else 0.12):
        out.append(f"cut {l}")
    elif r < (0.42 if kind == "lossy" else 0.45):
        out.append(f"sync {l}")
    elif r < (0.70 if kind == "deletes" else 0.55):
        out.append(f"del {l} {rng.choice(names)}")
    else:
        size = rng.choice([1, 1, 2, 3] if n < 200 else [2, 4, 8])
        out.append(f"edit {l} {rng.choice(names)} {','.join(rng.choice(blocks) for _ in range(size))}")
print(len(out))
print("\n".join(out))
