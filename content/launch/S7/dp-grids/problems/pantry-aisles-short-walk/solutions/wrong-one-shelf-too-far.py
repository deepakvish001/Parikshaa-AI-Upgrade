import sys
from collections import deque


def best_gather(shelves, k):
    # shelves[i][j] is the value on shelf i of aisle j. Return the largest total.
    n = len(shelves)
    low = -10 ** 15
    best = [low] * n
    best[0] = 0
    for column in zip(*shelves):
        run = [0] * (n + 1)
        for i in range(n):
            run[i + 1] = run[i] + column[i]
        new = [low] * n
        for down in (True, False):
            order = range(n) if down else range(n - 1, -1, -1)
            key = [best[i] - run[i] if down else best[i] + run[i + 1] for i in range(n)]
            window = deque()
            for leave in order:
                while window and key[window[-1]] <= key[leave]:
                    window.pop()
                window.append(leave)
                if abs(leave - window[0]) > k + 1:
                    window.popleft()
                value = key[window[0]] + (run[leave + 1] if down else -run[leave])
                if value > new[leave]:
                    new[leave] = value  # viz: leave
        best = new
    return best[n - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    shelves = [data[3 + i * m: 3 + (i + 1) * m] for i in range(n)]
    print(best_gather(shelves, k))


main()
