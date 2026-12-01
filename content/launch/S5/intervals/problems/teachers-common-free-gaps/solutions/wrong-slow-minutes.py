import sys

# Correct but too slow: marks every minute of every busy period inside the day, one by one, then reads
# the free runs. The work is the total length of all busy periods: up to about 2 * 10^9 minutes.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    k, s, e = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    busy_min = bytearray(e - s)
    for _ in range(k):
        c = int(data[pos])
        pos += 1
        for _ in range(c):
            l, r = int(data[pos]), int(data[pos + 1])
            pos += 2
            for x in range(max(l, s), min(r, e)):
                busy_min[x - s] = 1
    res = []
    x = s
    while x < e:
        if busy_min[x - s]:
            x += 1
            continue
        y = x
        while y < e and not busy_min[y - s]:
            y += 1
        res.append((x, y))
        x = y
    out.append(str(len(res)))
    for a, b in res:
        out.append(f"{a} {b}")
print("\n".join(out))
