import sys

# Plainly correct: keep the board as a Python set and, for every closest line, try every value.
# min with the key (distance, value) picks the nearest value and, on a tie, the smaller one.
data = sys.stdin.read().split()
q = int(data[0])
board = set()
lines = []
for k in range(q):
    op, v = data[1 + 2 * k], int(data[2 + 2 * k])
    if op == "insert":
        board.add(v)
    elif op == "erase":
        board.discard(v)
    elif not board:
        lines.append("NONE")
    else:
        lines.append(str(min(board, key=lambda w: (abs(w - v), w))))
print("\n".join(lines))
