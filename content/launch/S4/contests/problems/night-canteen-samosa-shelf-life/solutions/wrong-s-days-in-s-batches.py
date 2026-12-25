import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), int(data[1])
    d = [int(x) for x in data[2:2 + n]]
    total = [0]
    for x in d:
        total.append(total[-1] + x)
    best = 0
    for i in range(1, n + 1):
        w = min(s, i)
        best = max(best, (total[i] - total[i - w] + w - 1) // w)
    print(best)


main()
