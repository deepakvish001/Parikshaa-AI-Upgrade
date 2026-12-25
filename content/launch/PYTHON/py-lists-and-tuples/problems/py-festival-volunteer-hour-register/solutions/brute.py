import sys


data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
reg = []
for i in range(n):
    reg.append((data[2 + 3 * i], data[3 + 3 * i], int(data[4 + 3 * i])))
pos = 2 + 3 * n
for _ in range(q):
    team, extra = data[pos], int(data[pos + 1])
    pos += 2
    copy = list(reg)
    changed = 0
    for i in range(n):
        if copy[i][1] == team and extra > 0:
            copy[i] = (copy[i][0], team, copy[i][2] + extra)
            changed += 1
    print(sum(r[2] for r in reg), sum(r[2] for r in copy), changed)
    reg = copy
for r in reg:
    print(r[0], r[1], r[2])
