import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:]]
    ways = 0
    for mask in range(1 << n):
        if sum(p[i] for i in range(n) if mask >> i & 1) == k:
            ways += 1
    print(ways % 1000000007)


main()
