import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    w = sorted(int(x) for x in data[2:])
    best = 0
    for r in range(n):
        left = k
        length = 0
        j = r
        while j >= 0 and w[r] - w[j] <= left:
            left -= w[r] - w[j]
            length += 1
            j -= 1
        best = max(best, length)
    print(best)


main()
