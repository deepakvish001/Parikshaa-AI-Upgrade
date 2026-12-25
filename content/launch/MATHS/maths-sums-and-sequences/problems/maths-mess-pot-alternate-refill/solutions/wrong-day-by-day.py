import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        v, b, x, c1, c2, n = map(int, data[1 + 6 * i:7 + 6 * i])
        for day in range(1, n + 1):
            fresh = c1 if day % 2 == 1 else c2
            x = ((v - b) * x + b * fresh) / v
        print("%.6f" % x)


main()
