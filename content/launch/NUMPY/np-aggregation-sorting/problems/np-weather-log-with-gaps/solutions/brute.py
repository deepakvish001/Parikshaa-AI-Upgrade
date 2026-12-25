import sys

tok = sys.stdin.read().split()
p = 1
for _ in range(int(tok[0])):
    d, h = int(tok[p]), int(tok[p + 1])
    p += 2
    table = []
    for i in range(d):
        table.append([None if v == "x" else int(v) for v in tok[p:p + h]])
        p += h
    for j in range(h):
        count, total, top, day = 0, 0, None, 0
        for i in range(d):
            v = table[i][j]
            if v is None:
                continue
            count += 1
            total += v
            if top is None or v > top:
                top, day = v, i + 1
        print("%d %.4f %d" % (count, total / count if count else 0.0, day))
    best, warm = None, 0
    for i in range(d):
        real = [v for v in table[i] if v is not None]
        if real:
            avg = sum(real) / len(real)
            if best is None or avg > best:
                best, warm = avg, i + 1
    print(warm)
