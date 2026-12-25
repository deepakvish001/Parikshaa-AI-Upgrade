# Args: seed q k maxv mode. Prints one test: "q k" and q commands; every removal is of a score on
# the board, and the last command is a query.
# Modes:
#   random  any mix
#   fill    many adds first, then many queries (slow if the board is sorted for every query)
#   churn   remove scores from the best k often (the best of the rest must move up)
#   dup     only a few different scores: many equal values
#   small   the board is usually smaller than k
#   drain   many adds, then removals of the best scores with a question after each one
#   big     like fill, but every score is close to maxv (the sum passes 32 bits)
import random
import sys

args = sys.stdin.readline().split()
seed, q, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
vals = list(range(1, maxv + 1)) if mode != "dup" else [rng.randint(1, maxv) for _ in range(3)]
board = []
cmds = []
for i in range(q):
    if i == q - 1:
        cmds.append("3")
        break
    if mode == "fill":
        c = 1 if i < q // 2 else (3 if rng.random() < 0.9 else 2)
    elif mode == "drain":
        c = 1 if i < q // 2 else (2 if i % 2 == 0 else 3)
    elif mode == "big":
        c = 1 if i < q // 2 else (3 if rng.random() < 0.9 else 2)
    elif mode == "small":
        c = rng.choice([1, 2, 2, 3])
    else:
        c = rng.choice([1, 1, 2, 3])
    if c == 2 and not board:
        c = 1
    if c == 1:
        if mode == "dup":
            x = rng.choice(vals)
        elif mode == "big":
            x = rng.randint(maxv - maxv // 100, maxv)
        else:
            x = rng.randint(1, maxv)
        board.append(x)
        cmds.append(f"1 {x}")
    elif c == 2:
        if mode == "drain":
            if i == q // 2 + (q // 2) % 2:
                board.sort()
            j = len(board) - 1
        elif mode == "churn":
            board.sort()
            j = rng.randint(max(0, len(board) - k), len(board) - 1)
        else:
            j = rng.randrange(len(board))
        board[j], board[-1] = board[-1], board[j]
        cmds.append(f"2 {board.pop()}")
    else:
        cmds.append("3")
print(q, k)
print("\n".join(cmds))
