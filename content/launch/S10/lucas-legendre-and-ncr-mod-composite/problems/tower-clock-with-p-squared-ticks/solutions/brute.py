import sys


def main():
    data = sys.stdin.read().split()
    p, t = int(data[0]), int(data[1])
    for i in range(t):
        n, k = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        value = 1
        for j in range(min(k, n - k)):
            value = value * (n - j) // (j + 1)
        rest = value % (p * p)
        print(rest // p, rest % p)


main()
