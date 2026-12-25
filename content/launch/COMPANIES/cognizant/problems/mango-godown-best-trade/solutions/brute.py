import sys


def main():
    data = sys.stdin.read().split()
    n, d, c = int(data[0]), int(data[1]), int(data[2])
    p = [int(x) for x in data[3:]]
    best = 0
    for i in range(n):
        for j in range(i + d, n):
            best = max(best, p[j] - p[i] - c * (j - i))
    print(best)


main()
