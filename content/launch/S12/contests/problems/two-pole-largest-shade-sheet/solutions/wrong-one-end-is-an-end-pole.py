import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:n + 1]]
    h = [int(v) for v in data[n + 1:2 * n + 1]]
    best = 0
    for i in range(n):
        best = max(best, (h[0] + h[i]) * (x[i] - x[0]), (h[i] + h[n - 1]) * (x[n - 1] - x[i]))
    print(best)


main()
