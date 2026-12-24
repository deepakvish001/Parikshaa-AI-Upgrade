import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, f, d = data[0], data[1], data[2:]
    best = max(d)
    for i in range(n):
        for j in range(i, n):
            total = sum(d[i:j + 1])
            best = max(best, total)
            if j > i:
                for s in range(i, j + 1):
                    best = max(best, total - d[s] - f)
    print(best)


main()
