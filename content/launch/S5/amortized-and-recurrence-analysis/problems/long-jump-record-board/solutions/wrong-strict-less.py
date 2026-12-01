import sys

board = []


def add_jump(h):
    # Bug: removes only entries strictly shorter than h, so an equal jump stays on the board.
    removed = 0
    while board and board[-1] < h:
        board.pop()
        removed += 1
    board.append(h)
    return removed


data = sys.stdin.buffer.read().split()
n = int(data[0])
total = most = 0
for i in range(n):
    r = add_jump(int(data[1 + i]))
    total += r
    most = max(most, r)
print(total, most, len(board))
