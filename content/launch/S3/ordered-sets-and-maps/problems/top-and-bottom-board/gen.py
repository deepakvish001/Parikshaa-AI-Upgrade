# Args: seed q mode. Prints one test: q operations "add x", "remove x" or "extremes", x in
# 1..10^9. A remove always names a bid that is on the board. The last operation is extremes if
# none came before.
# Modes:
#   random - a mix over bids anywhere in 1..10^9
#   dup    - only 4 different bids, many copies of each (erase(x) and TreeSet lose copies)
#   small  - bids 1..20
#   ends   - removes usually take 1 copy of the current smallest or largest bid
#   grow   - adds first, then extremes lines on a big board (a scan per line is too slow)
#   empty  - the board keeps emptying, with extremes lines in between
#   big    - bids near 10^9 (the longest lines)
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**9
if mode == "dup":
    kinds = rng.sample(range(1, M + 1), 4)
    bid = lambda: rng.choice(kinds)
elif mode == "small":
    bid = lambda: rng.randint(1, 20)
elif mode == "big":
    bid = lambda: rng.randint(M - 500, M)
else:
    bid = lambda: rng.randint(1, M)
weights = {"random": (5, 3, 2), "dup": (5, 4, 3), "small": (5, 3, 3), "ends": (5, 4, 3),
           "empty": (3, 4, 3), "big": (4, 2, 4), "grow": (1, 0, 0)}[mode]
board = []
ops = []
shows = 0
for k in range(q):
    if mode == "grow":
        kind = "add" if k < q // 2 else ("extremes" if k % 50 else "remove")
    else:
        kind = rng.choices(["add", "remove", "extremes"], weights)[0]
    if k == q - 1 and shows == 0:
        kind = "extremes"
    if kind == "remove" and not board:
        kind = "add"
    if kind == "extremes":
        ops.append("extremes")
        shows += 1
    elif kind == "add":
        x = bid()
        if mode in ("dup", "ends") and board and rng.random() < 0.4:
            x = rng.choice(board)
        board.append(x)
        ops.append(f"add {x}")
    else:
        if mode == "ends" and rng.random() < 0.8:
            x = min(board) if rng.random() < 0.5 else max(board)
            i = board.index(x)
        else:
            i = rng.randrange(len(board))
        board[i], board[-1] = board[-1], board[i]
        ops.append(f"remove {board.pop()}")
print(q)
print("\n".join(ops))
