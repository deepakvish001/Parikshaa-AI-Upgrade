import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    for x in data[2 + n:2 + n + q]:
        x = int(x)
        total = 0
        for v in a:
            total += abs(v - x)
        print(total)


main()
