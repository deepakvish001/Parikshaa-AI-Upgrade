import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, p = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        best, where, value = 0, 0, 1
        for k in range(n + 1):
            x, depth = value, 0
            while x % p == 0:
                x //= p
                depth += 1
            if depth > best:
                best, where = depth, k
            value = value * (n - k) // (k + 1)
        print(best, where)


main()
