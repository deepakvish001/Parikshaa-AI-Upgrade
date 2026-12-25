import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, r = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        ways = [1] + [0] * n
        for size in range(1, n + 1):
            new = [0] * (n + 1)
            for total in range(n + 1):
                for c in range(min(r, total // size) + 1):
                    new[total] += ways[total - c * size]
            ways = new
        print(ways[n] % 1000000007)


main()
