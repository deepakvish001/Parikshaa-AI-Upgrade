import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, a, b, q = data[:4]
    for j in range(q):
        low, high, t = data[4 + 3 * j:7 + 3 * j]
        x, y, total = a, b, 0
        for i in range(1, high + 1):
            if i >= low and x == t:
                total += 1
            x, y = y, (x + y) % m
        print(total)


main()
