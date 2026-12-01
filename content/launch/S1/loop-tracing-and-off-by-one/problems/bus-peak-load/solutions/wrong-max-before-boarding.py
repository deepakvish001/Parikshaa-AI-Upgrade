import sys

data = sys.stdin.read().split()
n = int(data[0])
on_board = 0
best = 0
for i in range(1, n + 1):
    a = int(data[2 * i - 1])
    b = int(data[2 * i])
    on_board = on_board - a
    # the maximum is checked here, before the boarding, so the load after the
    # boarding is checked only at the next stop, and the last stop is never checked
    if on_board > best:
        best = on_board
    on_board = on_board + b
print(best)
