import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a, up, down = data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:]
    low, high = min(a), max(a)
    best = [0] * (high - low + 1)
    for i in range(n):
        running = None
        nxt = [0] * len(best)
        for k in range(len(best) - 1, -1, -1):
            h = low + k
            here = best[k] + (up[i] * (h - a[i]) if h > a[i] else down[i] * (a[i] - h))
            running = here if running is None else min(running, here)
            nxt[k] = running
        best = nxt
    print(best[0])


main()
