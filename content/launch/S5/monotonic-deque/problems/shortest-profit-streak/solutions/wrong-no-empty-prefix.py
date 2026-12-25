import sys
from collections import deque


def shortest_streak(a, k):
    n = len(a)
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + a[i]
    dq = deque()
    best_len, best_start = -1, -1
    for r in range(1, n + 1):
        while dq and pre[r] - pre[dq[0]] >= k:
            l = dq.popleft()  # l is done: any later end r' > r would only make a longer streak
            if best_len == -1 or r - l < best_len:
                best_len, best_start = r - l, l + 1
        while dq and pre[dq[-1]] >= pre[r]:
            dq.pop()  # pre[r] is lower and closer: the old start can never give a shorter streak
        dq.append(r)
    return best_len, best_start


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        length, start = shortest_streak(a, k)
        out.append("-1" if length == -1 else f"{length} {start}")
    sys.stdout.write("\n".join(out) + "\n")


main()
