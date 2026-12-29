import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
N = 9 if kind == "large" else 5


def fresh():
    global R, C, spots
    R, C, spots = rng.randint(3, N), rng.randint(3, N), []
    rows.append(f"board {R} {C}")


def cell(wide=False):
    return (rng.randint(0, R + 1), rng.randint(0, C + 1)) if wide else (rng.randint(1, R), rng.randint(1, C))


fresh()
while len(rows) < q:
    x = rng.random()
    if x < 0.02:
        fresh()
    elif x < 0.32 or not spots:
        k = rng.choice(["cart", "frog", "sparrow", "sparrow"] if kind == "own" else ["cart", "cart", "frog", "sparrow"])
        r, c = cell(rng.random() < 0.1)
        side = rng.choice(["red", "blue"])
        reach = f" {rng.randint(1, N)}" if k == "cart" else ""
        rows.append(f"{k} {side}{reach} {r} {c}")
        spots.append((r, c))
    else:
        r, c = rng.choice(spots[-12:]) if rng.random() < 0.9 else cell(True)
        if x < 0.6:
            rows.append(f"moves {r} {c}")
        elif x < 0.68:
            rows.append(f"at {r} {c}")
        else:
            d = rng.choice([(0, 1), (1, 0), (0, 2), (2, 0), (1, 1), (0, 3), (3, 0), (1, -1)])
            s = rng.choice([1, -1])
            a, b = min(R + 1, max(0, r + s * d[0])), min(C + 1, max(0, c + s * d[1]))
            rows.append(f"move {r} {c} {a} {b}")
            spots.append((a, b))
print(q)
print("\n".join(rows))
