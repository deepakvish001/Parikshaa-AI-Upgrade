# Args: seed q mode. Prints one test: q lines "insert v", "erase v" or "closest v", with
# -2 * 10^9 <= v <= 2 * 10^9. There is at least 1 closest line.
# Modes:
#   random - values anywhere in -2 * 10^9 .. 2 * 10^9
#   small  - values in -10 .. 10, so ties and repeats happen often (the brute checks these)
#   ties   - values on a grid of even steps, closest lines often exactly halfway
#   wide   - few values near -2 * 10^9 and 2 * 10^9, closest lines in between (gaps pass 2^31)
#   churn  - many erases of values on the board, plus inserts of values already there
#   dec    - inserts from large to small, then closest lines
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 2 * 10**9
board = []
present = set()
ops = []
asks = 0


def value():
    if mode == "small":
        return rng.randint(-10, 10)
    if mode == "ties":
        return rng.randint(-50, 50) * 40000000
    if mode == "wide":
        return rng.choice([-M + rng.randint(0, 1000), M - rng.randint(0, 1000), rng.randint(-M, M)]) if rng.random() < 0.15 else rng.choice([-M + rng.randint(0, 1000), M - rng.randint(0, 1000)])
    return rng.randint(-M, M)


if mode == "dec":
    n = q * 2 // 3
    start = M - rng.randint(0, 1000)
    for j in range(n):
        ops.append(f"insert {start - j * 60000}")
    for j in range(q - n):
        ops.append(f"closest {rng.randint(-M, M)}")
    asks = q - n
else:
    weights = {"random": (4, 2, 4), "small": (4, 3, 4), "ties": (3, 1, 5), "wide": (2, 1, 6),
               "churn": (4, 4, 3)}[mode]
    for k in range(q):
        kind = rng.choices(["insert", "erase", "closest"], weights)[0]
        if k == q - 1 and asks == 0:
            kind = "closest"
        if kind == "insert":
            v = rng.choice(board) if board and mode == "churn" and rng.random() < 0.3 else value()
            if v not in present:
                present.add(v)
                board.append(v)
        elif kind == "erase":
            if board and rng.random() < 0.8:
                v = rng.choice(board)
                present.discard(v)
                board.remove(v)
            else:
                v = value()
                if v in present:
                    present.discard(v)
                    board.remove(v)
        else:
            asks += 1
            if mode == "ties" and rng.random() < 0.6:
                v = rng.randint(-50, 49) * 40000000 + 20000000
            elif mode == "wide":
                v = rng.randint(-M, M)
            elif board and rng.random() < 0.3:
                v = max(-M, min(M, rng.choice(board) + rng.randint(-2, 2)))
            else:
                v = value()
        ops.append(f"{kind} {v}")
print(q)
print("\n".join(ops))
