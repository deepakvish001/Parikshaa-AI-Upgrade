import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    latest = 0
    total = 0
    for r in range(n):
        for i in range(r - 1, latest - 1, -1):
            if a[i] ^ a[r] >= k:
                latest = i + 1
                break
        total += latest
    print(total)


main()
