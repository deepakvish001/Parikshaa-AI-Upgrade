import sys

# Plainly correct, no sorted structure: a list of every bid on the board. remove takes out
# 1 copy; extremes scans the whole list with min and max.
data = sys.stdin.read().split()
q = int(data[0])
board = []
lines = []
pos = 1
for _ in range(q):
    op = data[pos]
    pos += 1
    if op == "extremes":
        lines.append(f"{min(board)} {max(board)}" if board else "EMPTY")
        continue
    x = int(data[pos])
    pos += 1
    if op == "add":
        board.append(x)
    else:
        board.remove(x)
print("\n".join(lines))
