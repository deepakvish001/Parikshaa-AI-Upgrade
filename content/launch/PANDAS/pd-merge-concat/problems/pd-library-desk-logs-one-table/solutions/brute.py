import sys

d = sys.stdin.read().split()
p = 1
for _ in range(int(d[0])):
    k, q = int(d[p]), int(d[p + 1])
    p += 2
    rows = []
    for desk in range(1, k + 1):
        r = int(d[p])
        p += 1
        for i in range(r):
            rows.append((desk, d[p], d[p + 1]))
            p += 2
    print(len(rows))
    for i in range(q):
        print(*rows[int(d[p])])
        p += 1
