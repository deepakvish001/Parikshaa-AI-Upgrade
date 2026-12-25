import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    ways = [1] + [0] * n
    for r in range(1, n + 1):
        top = 0
        total = 0
        for l in range(r - 1, -1, -1):
            if a[l] > top:
                top = a[l]
            if a[l] == top or a[r - 1] == top:
                total += ways[l]
        ways[r] = total % 1000000007
    print(ways[n])


main()
