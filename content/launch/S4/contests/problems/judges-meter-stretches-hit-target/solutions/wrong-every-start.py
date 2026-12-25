import sys


def main():
    data = sys.stdin.read().split()
    n, target = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    total = 0
    for l in range(n):
        meter = 0
        for r in range(l, n):
            meter = a[r] - meter
            if meter == target:
                total += 1
    print(total)


main()
