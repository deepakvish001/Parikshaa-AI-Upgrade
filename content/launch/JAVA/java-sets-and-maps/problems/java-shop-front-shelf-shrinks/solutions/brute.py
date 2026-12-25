import sys
lines = sys.stdin.read().split("\n")
head = lines[0].split()
rooms = [int(head[1]), int(head[2])]
shelf = [[], []]
for line in lines[1:int(head[0]) + 1]:
    p = line.split()
    op = p[0]
    s = int(p[1]) - 1
    row = shelf[s]
    if op == "count":
        print(len(row))
    elif op == "resize":
        rooms[s] = int(p[2])
        out = []
        while len(row) > rooms[s]:
            out.append(row.pop(0)[0])
        print(" ".join(out) if out else "-")
    else:
        at = -1
        for i in range(len(row)):
            if row[i][0] == p[2]:
                at = i
        if op == "use":
            if at < 0:
                print(-1)
            else:
                row.append(row.pop(at))
                print(row[-1][1])
        else:
            if at >= 0:
                row.pop(at)
            row.append((p[2], p[3]))
            print(row.pop(0)[0] if len(row) > rooms[s] else "-")
