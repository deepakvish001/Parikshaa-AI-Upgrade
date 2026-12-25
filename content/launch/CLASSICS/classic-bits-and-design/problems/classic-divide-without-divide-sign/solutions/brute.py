import sys


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        a, b = int(data[2 * k + 1]), int(data[2 * k + 2])
        q = abs(a) // abs(b)
        if (a < 0) != (b < 0):
            q = -q
        print(min(q, 2147483647))


main()
