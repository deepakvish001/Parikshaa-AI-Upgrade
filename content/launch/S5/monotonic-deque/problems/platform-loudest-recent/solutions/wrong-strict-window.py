import sys
from collections import deque


def loudest_recent(g, v, w):
    n = len(v)
    t = [0] * n
    now = 0
    for i in range(n):
        now += g[i]
        t[i] = now
    dq = deque()
    res = []
    for i in range(n):
        while dq and v[dq[-1]] <= v[i]:
            dq.pop()
        dq.append(i)
        while t[i] - t[dq[0]] >= w and dq[0] != i:  # BUG: drops an announcement exactly w seconds old
            dq.popleft()
        res.append(v[dq[0]])
    return res


def main():
    data = sys.stdin.buffer.read().split()
    n, w = int(data[0]), int(data[1])
    g = [int(x) for x in data[2:2 + n]]
    v = [int(x) for x in data[2 + n:2 + 2 * n]]
    sys.stdout.write("\n".join(map(str, loudest_recent(g, v, w))) + "\n")


main()
