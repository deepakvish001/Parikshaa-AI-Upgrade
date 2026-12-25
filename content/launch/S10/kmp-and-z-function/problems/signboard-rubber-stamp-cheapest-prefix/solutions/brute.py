import sys


def main():
    data = sys.stdin.read().split()
    n, a, b, s = int(data[0]), int(data[1]), int(data[2]), data[3]
    best, length = n * b, 0
    for size in range(1, n + 1):
        stamp = s[:size]
        covered = [False] * n
        for i in range(n - size + 1):
            if s[i:i + size] == stamp:
                for x in range(i, i + size):
                    covered[x] = True
        cost = a * size + b * covered.count(False)
        if cost < best:
            best, length = cost, size
    print(best, length)


main()
