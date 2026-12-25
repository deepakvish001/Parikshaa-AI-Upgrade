import sys


def main():
    data = sys.stdin.read().split()
    n, s, t = int(data[0]), int(data[1]), int(data[2])
    a = [int(v) for v in data[3:]]
    for _ in range(t):
        for i in range(n - 1, s - 1, -1):
            a[i] ^= a[i - s]
    print(*a)


main()
