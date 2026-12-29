import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
state = [[8, {}], [8, {}]]
now = 0
low, high = (7, 8) if kind == "large" else (3, 5)
usual = {"pin": ["rook", "bishop", "rook"], "own": ["scout", "scout", "rook"]}.get(kind, ["rook", "bishop", "knight", "scout"])


def fresh():
    size = rng.randint(low, high)
    rows.append(f"new {size}")
    state[now] = [size, {}]
    spots = [(r, c) for r in range(size) for c in range(size)]
    rng.shuffle(spots)
    many = min(len(spots) - 2, rng.randint(4, 7) if kind != "large" else rng.randint(10, 24))
    for i, (r, c) in enumerate(spots[:many + 2]):
        side = "white" if i % 2 else "black"
        what = "king" if i < 2 else rng.choice(usual)
        rows.append(f"place {what} {side} {r} {c}")
        state[now][1][(r, c)] = (what, side)


fresh()
while len(rows) < q - 1:
    size, seen = state[now]
    x = rng.random()
    side = rng.choice(["white", "black"])
    if x < 0.04:
        fresh()
    elif x < 0.08:
        rows.append("other")
        now = 1 - now
    elif x < 0.14:
        what, r, c = rng.choice(usual + ["king"]), rng.randint(0, size), rng.randint(0, size)
        rows.append(f"place {what} {side} {r} {c}")
        if r < size and c < size:
            seen.setdefault((r, c), (what, side))
    elif x < 0.34 and seen:
        r, c = rng.choice(sorted(seen))
        rows.append(f"moves {r} {c}")
    elif x < 0.5:
        rows.append(f"state {side}")
    elif seen:
        r, c = rng.choice(sorted(seen))
        what, owner = seen[(r, c)]
        steps = {
            "king": [(0, 1), (1, 0), (1, 1), (1, -1), (0, -1), (-1, 0), (-1, -1), (-1, 1)],
            "rook": [(0, 1), (1, 0), (0, -1), (-1, 0), (0, 2), (2, 0), (0, -2), (-2, 0), (3, 0), (0, 3)],
            "bishop": [(1, 1), (1, -1), (-1, 1), (-1, -1), (2, 2), (-2, 2), (2, -2), (-2, -2)],
            "knight": [(1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1)],
            "scout": [(0, 2), (2, 0), (0, -2), (-2, 0)],
        }[what]
        steps = [s for s in steps if 0 <= r + s[0] < size and 0 <= c + s[1] < size] or [(0, 0)]
        down, right = rng.choice(steps) if rng.random() < 0.93 else (0, 0)
        if rng.random() < 0.05:
            owner = side
        rows.append(f"move {owner} {r} {c} {r + down} {c + right}")
        if rng.random() < 0.6 and (r + down, c + right) not in seen:
            seen[(r + down, c + right)] = seen.pop((r, c))
    else:
        rows.append(f"moves {rng.randint(0, 9)} {rng.randint(0, 9)}")
rows = rows[:q - 1] + ["state white"]
print(q)
print("\n".join(rows))
