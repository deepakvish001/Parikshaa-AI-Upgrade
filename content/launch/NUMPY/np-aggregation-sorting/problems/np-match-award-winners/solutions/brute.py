import sys

d = sys.stdin.read().split()
p = 1
for _ in range(int(d[0])):
    n, m = int(d[p]), int(d[p + 1])
    p += 2
    table = []
    for i in range(n):
        table.append([int(x) for x in d[p:p + m]])
        p += m
    winners = []
    best, where = -1, 0
    for j in range(m):
        top, who = -1, 0
        for i in range(n):
            if table[i][j] >= top:
                top, who = table[i][j], i + 1
        winners.append(who)
        if top > best:
            best, where = top, j + 1
    print(*winners)
    print(where)
