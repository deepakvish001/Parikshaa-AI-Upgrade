import sys
from collections import deque


def loudest_recent(g, v, w):
    # Announcement i happens at time t[i] = g[0] + ... + g[i]. For each i, print the loudest
    # announcement j <= i with t[i] - t[j] <= w. The window is set by time, not by a count, so
    # several old announcements can leave it at once. Deque of indices, loudness falling front to back.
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
            dq.pop()  # older and not louder: it can never be the loudest again
        dq.append(i)
        while t[i] - t[dq[0]] > w:
            dq.popleft()  # more than w seconds ago; a long gap can push out many at once
        top = v[dq[0]]  # viz: answer
        res.append(top)
    return res


def main():
    data = sys.stdin.buffer.read().split()
    n, w = int(data[0]), int(data[1])
    g = [int(x) for x in data[2:2 + n]]
    v = [int(x) for x in data[2 + n:2 + 2 * n]]
    sys.stdout.write("\n".join(map(str, loudest_recent(g, v, w))) + "\n")


main()
