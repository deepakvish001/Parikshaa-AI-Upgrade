import sys

data = sys.stdin.read().split()
q, k = int(data[0]), int(data[1])
board = []
out = []
pos = 2
for _ in range(q):
    op = data[pos]
    if op == "1":
        board.append(int(data[pos + 1]))
        pos += 2
    elif op == "2":
        board.remove(int(data[pos + 1]))
        pos += 2
    else:
        out.append(sum(sorted(board, reverse=True)[:k]))
        pos += 1
print("\n".join(map(str, out)))
