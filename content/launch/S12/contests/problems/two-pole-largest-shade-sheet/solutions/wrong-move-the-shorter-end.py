import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:n + 1]]
    h = [int(v) for v in data[n + 1:2 * n + 1]]
    i, j, best = 0, n - 1, 0
    while i < j:
        best = max(best, (h[i] + h[j]) * (x[j] - x[i]))
        if h[i] < h[j]:
            i += 1
        else:
            j -= 1
    print(best)


main()
