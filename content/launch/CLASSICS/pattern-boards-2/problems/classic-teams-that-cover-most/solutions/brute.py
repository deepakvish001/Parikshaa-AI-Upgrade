import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    best, count = -1, 0
    for mask in range(1, 1 << n):
        value = 0
        for i in range(n):
            if mask >> i & 1:
                value |= a[i]
        if value > best:
            best, count = value, 1
        elif value == best:
            count += 1
    print(best, count)


main()
