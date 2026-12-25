import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    left = [int(x) for x in data[2:]]
    out = []
    while left:
        best = min(left[:k + 1])
        left.remove(best)
        out.append(best)
    print(*out)


main()
