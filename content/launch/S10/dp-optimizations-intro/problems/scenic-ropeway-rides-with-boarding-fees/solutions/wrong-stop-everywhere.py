import sys


def scenic_score(n, k, h, f):
    best = [0] * n
    up, down = deque(), deque()
    for j in range(1, n):
        i = j - 1
        plus, minus = best[i] + h[i], best[i] - h[i]
        while up and up[-1][1] <= plus:
            up.pop()
        up.append((i, plus))
        while down and down[-1][1] <= minus:
            down.pop()
        down.append((i, minus))
        if up[0][0] < j - k:
            up.popleft()
        if down[0][0] < j - k:
            down.popleft()
        best[j] = max(up[0][1] - h[j], down[0][1] + h[j]) - f[j]  # viz: ride
    return sum(abs(h[j] - h[j - 1]) - f[j] for j in range(1, n))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(scenic_score(n, k, data[2:2 + n], data[2 + n:]))


from collections import deque
main()
