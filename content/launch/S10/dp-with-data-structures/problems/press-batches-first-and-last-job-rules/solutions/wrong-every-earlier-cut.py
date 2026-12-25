import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    b = [int(x) for x in data[n + 1:2 * n + 1]]
    ways = [1] + [0] * n
    for i in range(1, n + 1):
        for j in range(i):
            if a[j] <= i - j <= b[i - 1]:
                ways[i] = (ways[i] + ways[j]) % 1000000007
    print(ways[n])


main()
