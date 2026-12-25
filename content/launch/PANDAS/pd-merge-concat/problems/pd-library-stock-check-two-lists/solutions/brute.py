import sys

d = sys.stdin.read().split()
p = 1
for _ in range(int(d[0])):
    a, b = int(d[p]), int(d[p + 1])
    p += 2
    reg = {}
    for i in range(a):
        reg[int(d[p])] = int(d[p + 1])
        p += 2
    sh = {}
    for i in range(b):
        sh[int(d[p])] = int(d[p + 1])
        p += 2
    ids = sorted(set(reg) | set(sh))
    print(len(ids))
    for k in ids:
        if k not in sh:
            status = "MISSING"
        elif k not in reg:
            status = "EXTRA"
        elif reg[k] == sh[k]:
            status = "OK"
        else:
            status = "DIFF"
        print(k, status, reg.get(k, 0), sh.get(k, 0))
