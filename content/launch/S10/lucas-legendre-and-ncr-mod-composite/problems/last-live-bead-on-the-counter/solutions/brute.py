import sys


def main():
    data = sys.stdin.read().split()
    b, t = int(data[0]), int(data[1])
    for i in range(t):
        n, k = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        value = 1
        for j in range(min(k, n - k)):
            value = value * (n - j) // (j + 1)
        zeros = 0
        while value % b == 0:
            value //= b
            zeros += 1
        print(zeros, value % b)


main()
