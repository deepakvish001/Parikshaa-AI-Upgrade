import sys

d = sys.stdin.read().split()
p = 1
for _ in range(int(d[0])):
    s, k = int(d[p]), int(d[p + 1])
    p += 2
    for i in range(s):
        row = [int(x) for x in d[p:p + k]]
        p += k
        top = row[0]
        for x in row:
            if x > top:
                top = x
        print(" ".join(str(top - x) for x in row))
