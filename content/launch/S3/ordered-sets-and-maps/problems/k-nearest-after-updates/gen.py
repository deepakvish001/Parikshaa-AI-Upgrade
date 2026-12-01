# Args: seed q mode. Prints one test: q lines "insert v", "erase v" or "near x k", with
# -2 * 10^9 <= v, x <= 2 * 10^9, 1 <= k <= 4 * 10^4, the sum of all k at most 7 * 10^4, and at
# least 1 near line.
# Modes:
#   small   - values in -10 .. 10 and k up to 6: ties, repeats and running off both ends
#             (the brute checks these)
#   random  - values anywhere in -2 * 10^9 .. 2 * 10^9, small k
#   ties    - values on a grid of even steps and x often exactly halfway: the tie rule decides
#   wide    - values near -2 * 10^9 and 2 * 10^9, x in between: distances pass 2^31 - 1
#   edges   - x often below the smallest or above the largest value: 1 side runs out at once
#   churn   - many erases of values in the set, plus inserts of values already there
#   bigk    - few near lines with k up to the whole set and beyond
#   sortall - first about q / 2 inserts, then near lines with k <= 3 (sorting the whole set
#             for every near line is far too slow)
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 2 * 10**9
BUDGET = 70000
board = []
present = set()
ops = []
asks = 0
spent = 0


def value():
    if mode == "small":
        return rng.randint(-10, 10)
    if mode == "ties":
        return rng.randint(-50, 50) * 40000000
    if mode == "wide":
        return rng.choice([-M + rng.randint(0, 1000), M - rng.randint(0, 1000)]) if rng.random() < 0.85 else rng.randint(-M, M)
    if mode == "edges":
        return rng.randint(-10**6, 10**6)
    return rng.randint(-M, M)


def ask_x():
    if mode == "ties" and rng.random() < 0.6:
        return rng.randint(-50, 49) * 40000000 + 20000000
    if mode == "edges" and rng.random() < 0.6:
        return rng.choice([rng.randint(-M, -10**6 - 1), rng.randint(10**6 + 1, M)])
    if mode == "wide":
        return rng.randint(-M, M)
    if board and rng.random() < 0.3:
        return max(-M, min(M, rng.choice(board) + rng.randint(-2, 2)))
    return value()


def ask_k(left):
    if mode == "small":
        k = rng.randint(1, 6)
    elif mode == "bigk":
        k = rng.randint(1, len(board) + 20)
    elif mode == "sortall":
        k = rng.randint(1, 3)
    else:
        k = rng.choice([1, 1, 2, 3, 5, 10])
    return max(1, min(k, 40000, left))


def insert(v):
    if v not in present:
        present.add(v)
        board.append(v)


if mode == "sortall":
    n = q // 2
    for _ in range(n):
        v = value()
        insert(v)
        ops.append(f"insert {v}")
    for _ in range(q - n):
        k = ask_k(BUDGET - spent)
        spent += k
        ops.append(f"near {ask_x()} {k}")
    asks = q - n
else:
    weights = {"random": (4, 2, 4), "small": (4, 3, 4), "ties": (3, 1, 5), "wide": (2, 1, 6),
               "edges": (3, 1, 5), "churn": (4, 4, 3), "bigk": (12, 2, 1)}[mode]
    for j in range(q):
        kind = rng.choices(["insert", "erase", "near"], weights)[0]
        left = BUDGET - spent - (q - j - 1)   # keep at least 1 for every later line
        if (j == q - 1 and asks == 0) or (kind == "near" and left < 1):
            kind = "near" if left >= 1 and asks == 0 else "insert"
        if kind == "insert":
            v = rng.choice(board) if board and mode == "churn" and rng.random() < 0.3 else value()
            insert(v)
            ops.append(f"insert {v}")
        elif kind == "erase":
            if board and rng.random() < 0.8:
                v = rng.choice(board)
            else:
                v = value()
            if v in present:
                present.discard(v)
                board.remove(v)
            ops.append(f"erase {v}")
        else:
            k = ask_k(left)
            spent += k
            asks += 1
            ops.append(f"near {ask_x()} {k}")
print(q)
print("\n".join(ops))
