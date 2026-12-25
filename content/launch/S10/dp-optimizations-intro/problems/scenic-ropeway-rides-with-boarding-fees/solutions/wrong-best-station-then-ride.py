import sys


def scenic_score(n, k, h, f):
    best = [0] * n
    up, down = deque(), deque()
    top = deque()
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
        while top and best[top[-1]] <= best[i]:
            top.pop()
        top.append(i)
        if top[0] < j - k:
            top.popleft()
        best[j] = best[top[0]] + abs(h[j] - h[top[0]]) - f[j]  # viz: ride
    return best[n - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(scenic_score(n, k, data[2:2 + n], data[2 + n:]))


from collections import deque
main()
