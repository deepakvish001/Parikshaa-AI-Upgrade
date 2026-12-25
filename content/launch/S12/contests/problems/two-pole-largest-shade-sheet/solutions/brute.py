import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:n + 1]]
    h = [int(v) for v in data[n + 1:2 * n + 1]]
    best = 0
    for i in range(n):
        for j in range(i + 1, n):
            best = max(best, (h[i] + h[j]) * (x[j] - x[i]))
    print(best)


main()
