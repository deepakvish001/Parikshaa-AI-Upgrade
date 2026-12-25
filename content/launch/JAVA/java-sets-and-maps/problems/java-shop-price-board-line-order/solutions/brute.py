import sys
lines = sys.stdin.read().split("\n")
board = []
seen = []
for line in lines[1:int(lines[0]) + 1]:
    p = line.split()
    op = p[0]
    if op in ("top", "record"):
        k = int(p[1])
        got = ["%s=%s" % (a, b) for a, b in board[:k]] if op == "top" else seen[:k]
        print(" ".join(got) if got else "empty")
        continue
    at = -1
    for i in range(len(board)):
        if board[i][0] == p[1]:
            at = i
    if op == "post":
        if at < 0:
            board.append([p[1], p[2]])
        else:
            board[at][1] = p[2]
        if p[1] not in seen:
            seen.append(p[1])
    elif op == "price":
        print(board[at][1] if at >= 0 else -1)
    elif at >= 0:
        row = board.pop(at)
        if op == "renew":
            board.append(row)
