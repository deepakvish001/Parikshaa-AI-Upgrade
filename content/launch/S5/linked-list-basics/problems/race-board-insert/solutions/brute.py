import sys

# Brute force: keep (time, order) pairs in a Python list. After each new runner, append and sort the
# whole list again by time. sort is stable, and the newcomer is appended last, so on a tie it stays
# behind the runners already on the board.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, q = int(data[pos]), int(data[pos + 1])
    pos += 2
    board = []
    for _ in range(n):
        board.append((int(data[pos + 1]), int(data[pos])))
        pos += 2
    for _ in range(q):
        board.append((int(data[pos + 1]), int(data[pos])))
        pos += 2
        board.sort(key=lambda r: r[0])
    out.append(" ".join(str(b) for _, b in board))
print("\n".join(out))
