import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, count, size, kind = A[0], A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"
out = [f"{count} {''.join(rng.choice(letters) for _ in range(size)) or '-'}"]
near = rng.randrange(size + 1)
while len(out) < n:
    p, r = rng.randint(1, count), rng.random()
    typing = 0.62 if kind == "offline" else 0.45
    if r < typing:
        pos = near + rng.randint(0, 2) if kind in ("near", "offline") else rng.randint(0, 10000)
        if rng.random() < (0.6 if kind == "deletes" else 0.35):
            out.append(f"del {p} {pos}")
        else:
            out.append(f"ins {p} {pos} {''.join(rng.choice(letters) for _ in range(rng.randint(1, 3)))}")
    elif r < typing + 0.6 * (1 - typing):
        out.append(f"up {p}")
    else:
        out.append(f"down {p} {rng.choice([1, 1, 2, 5, 500])}")
print(len(out))
print("\n".join(out))
