import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
taken = []
def hall():
    r = rng.randint(1, 4) if kind != "large" else rng.randint(12, 20)
    top = 40 if kind == "large" else 9
    a = [rng.randint(1, top) for _ in range(r)]
    taken.clear()
    taken.extend([0] * n for n in a)
    rows.append(f"hall {r} " + " ".join(map(str, a)))
def place(k):
    for t in taken:
        for s in range(len(t) - k + 1):
            if not any(t[s:s + k]):
                t[s:s + k] = [1] * k
                return
hall()
while len(rows) < q:
    x = rng.random()
    if x < (0.02 if kind != "large" else 0.002) and len(rows) < q - 1:
        hall()
    elif x < (0.45 if kind != "gaps" else 0.35):
        k = min(40, rng.randint(1, max(map(len, taken)) + 1)) if rng.random() < 0.5 else rng.randint(1, 6)
        rows.append(f"seat {k}")
        place(k)
    elif x < 0.85:
        full = [(r, s) for r, t in enumerate(taken) for s in range(len(t)) if t[s]]
        if full and rng.random() < 0.85:
            r, s = rng.choice(full)
            taken[r][s] = 0
            rows.append(f"back {r + 1} {s + 1}")
        else:
            r, s = rng.randint(1, len(taken) + 1), rng.randint(1, 10)
            if r <= len(taken) and s <= len(taken[r - 1]):
                taken[r - 1][s - 1] = 0
            rows.append(f"back {r} {s}")
    else:
        rows.append("free")
print(q)
print("\n".join(rows))
