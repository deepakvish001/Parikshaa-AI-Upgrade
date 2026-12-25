import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), int(data[1])
    d = [int(x) for x in data[2:2 + n]]
    total, best = 0, 0
    for i, x in enumerate(d, 1):
        total += x
        w = min(s, i)
        best = max(best, (total + i - 1) // i, (x + w - 1) // w)
    print(best)


main()
