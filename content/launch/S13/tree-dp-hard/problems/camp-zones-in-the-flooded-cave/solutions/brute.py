import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    up = [0, 0] + data[2:n + 1]
    at = n + 1
    for _ in range(q):
        k = data[at]
        flooded = set(data[at + 1:at + 1 + k])
        at += 1 + k
        ways = [1] * (n + 1)
        for v in range(n, 0, -1):
            if v in flooded:
                ways[v] = 0
            ways[up[v]] = ways[up[v]] * (ways[v] + 1) % 1009
        print(ways[1] % 1009)


main()
