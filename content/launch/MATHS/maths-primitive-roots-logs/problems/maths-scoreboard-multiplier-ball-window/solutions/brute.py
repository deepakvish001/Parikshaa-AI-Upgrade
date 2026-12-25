import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, m, low, high = [int(v) for v in data[5 * i + 1:5 * i + 6]]
        x, total, first = 1, 0, -1
        for ball in range(high + 1):
            if x == b and ball >= low:
                total += 1
                if first < 0:
                    first = ball
            x = x * a % m
        print(total, first)


main()
