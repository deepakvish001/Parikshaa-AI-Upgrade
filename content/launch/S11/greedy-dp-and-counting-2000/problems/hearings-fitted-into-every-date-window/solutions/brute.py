import sys


def main():
    data = sys.stdin.read().split()
    n, last = int(data[0]), int(data[1])
    ending = {}
    for i in range(n):
        a, b = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        ending.setdefault(b, []).append(a)
    total = 0
    for x in range(1, last + 1):
        best = {x - 1: 0}
        for y in range(x, last + 1):
            value = best[y - 1]
            for a in ending.get(y, []):
                if a >= x:
                    value = max(value, best[a - 1] + 1)
            best[y] = value
            total += value
    print(total % 1000000007)


main()
