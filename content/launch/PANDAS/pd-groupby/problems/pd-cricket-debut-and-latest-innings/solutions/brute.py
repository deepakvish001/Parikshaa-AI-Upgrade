import sys


def key(row):
    d, m, y = row[1].split("-")
    return (int(y), int(m), int(d), int(row[2]))


data = sys.stdin.read().split()
pos = 1
for _ in range(int(data[0])):
    n = int(data[pos])
    pos += 1
    rows = [data[pos + 4 * i:pos + 4 * i + 4] for i in range(n)]
    pos += 4 * n
    for name in sorted(set(r[0] for r in rows)):
        low = high = None
        for r in rows:
            if r[0] != name:
                continue
            if low is None or key(r) < key(low):
                low = r
            if high is None or key(r) > key(high):
                high = r
        print(name, low[3], high[3])
