import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    goal = sorted(a)
    best = 1
    for mask in range(1 << (n - 1)):
        row, start = [], 0
        for i in range(n):
            if i == n - 1 or mask >> i & 1:
                row += sorted(a[start:i + 1])
                start = i + 1
        if row == goal:
            best = max(best, bin(mask).count("1") + 1)
    print(best)


main()
