import sys

# Bug (speed): the answers are right, but every extremes line scans the whole board with min
# and max. With 2 * 10^4 bids on the board and 2 * 10^4 extremes lines that is about 8 * 10^8
# element visits, far too slow in Python.
data = sys.stdin.buffer.read().split()
q = int(data[0])
board = []
lines = []
pos = 1
for _ in range(q):
    op = data[pos]
    pos += 1
    if op == b"extremes":
        lines.append(f"{min(board)} {max(board)}" if board else "EMPTY")
        continue
    x = int(data[pos])
    pos += 1
    if op == b"add":
        board.append(x)
    else:
        board.remove(x)
sys.stdout.write("\n".join(lines) + "\n")
