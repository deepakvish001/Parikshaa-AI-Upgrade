import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, d = data[0], data[1], data[2]
    c = data[3:3 + n]
    for k in range(q):
        a, b = data[3 + n + 2 * k], data[4 + n + 2 * k]
        total = 0
        for i in range(n):
            if c[i] != a:
                continue
            for j in range(n):
                if c[j] == b and abs(i - j) <= d:
                    total += 1
        print(total)


main()
