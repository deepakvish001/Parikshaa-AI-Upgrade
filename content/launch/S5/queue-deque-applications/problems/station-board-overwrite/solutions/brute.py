# The simplest idea: a Python list in queue order. Adding to a full board drops the first item.
import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
board = []
out = []
p = 2
for _ in range(q):
    op = data[p]
    p += 1
    if op == "A":
        board.append(int(data[p]))
        p += 1
        if len(board) > n:
            board.pop(0)
    elif op == "D":
        out.append(str(board.pop(0)) if board else "EMPTY")
    else:
        k = int(data[p])
        p += 1
        out.append(str(board[k - 1]) if k <= len(board) else "NONE")
out.append(" ".join(map(str, board)) if board else "EMPTY")
print("\n".join(out))
