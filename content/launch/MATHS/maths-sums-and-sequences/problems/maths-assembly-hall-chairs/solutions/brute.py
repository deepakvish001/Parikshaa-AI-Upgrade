import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    for i in range(t):
        a, d, n = (int(x) for x in data[1 + 3 * i:4 + 3 * i])
        total, row = 0, a
        for _ in range(n):
            total += row
            row += d
        print(total)


main()
