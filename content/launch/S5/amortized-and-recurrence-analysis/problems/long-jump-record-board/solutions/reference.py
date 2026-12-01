import sys

# The record board is a stack: the top is the newest entry. From bottom to top the entries
# always get strictly smaller.
board = []


def add_jump(h):
    # Remove every entry on top that is not longer than h, write h on top,
    # and return how many entries were removed.
    removed = 0
    while board and board[-1] <= h:
        board.pop()
        removed += 1  # viz: remove
    board.append(h)  # viz: write
    return removed


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    total = 0
    most = 0
    for i in range(n):
        r = add_jump(int(data[1 + i]))
        total += r
        most = max(most, r)
    print(total, most, len(board))


main()
