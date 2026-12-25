import sys


def loudest_recent(g, v, w):
    now = 0
    top, when = 0, 0
    res = []
    for gap, x in zip(g, v):
        now += gap
        if x >= top or now - when > w:
            top, when = x, now
        res.append(top)
    return res


data = sys.stdin.buffer.read().split()
n, w = int(data[0]), int(data[1])
g = [int(x) for x in data[2:2 + n]]
v = [int(x) for x in data[2 + n:2 + 2 * n]]
print("\n".join(map(str, loudest_recent(g, v, w))))
