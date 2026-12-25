import sys


def best_earning(n, a, b, c, d, v):
    low = -10**18
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + v[i]
    work = [0] + [low] * n
    rest = [0] + [low] * n
    qr, qw = deque(), deque()
    for i in range(1, n + 1):
        j = i - a
        if j >= 0 and rest[j] > low:
            key = rest[j] - pre[j]
            while qr and qr[-1][1] <= key:
                qr.pop()
            qr.append((j, key))
        while qr and qr[0][0] < i - b:
            qr.popleft()
        j = i - c
        if j >= 0 and work[j] > low:
            while qw and qw[-1][1] <= work[j]:
                qw.pop()
            qw.append((j, work[j]))
        while qw and qw[0][0] < i - d:
            qw.popleft()
        for j in (i - a, i - b):
            if j >= 0 and rest[j] > low:
                work[i] = max(work[i], rest[j] - pre[j] + pre[i])
        if qw:
            rest[i] = qw[0][1]  # viz: day
    return max(work[n], rest[n], -1)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a, b, c, d = data[:5]
    print(best_earning(n, a, b, c, d, data[5:]))


from collections import deque
main()
