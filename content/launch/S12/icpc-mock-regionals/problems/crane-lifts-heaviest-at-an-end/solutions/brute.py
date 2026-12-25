import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    ways = [1] + [0] * n
    for r in range(1, n + 1):
        heaviest = 0
        for start in range(r, 0, -1):
            heaviest = max(heaviest, a[start - 1])
            if a[start - 1] == heaviest or a[r - 1] == heaviest:
                ways[r] = (ways[r] + ways[start - 1]) % 1000000007
    print(ways[n])


main()
