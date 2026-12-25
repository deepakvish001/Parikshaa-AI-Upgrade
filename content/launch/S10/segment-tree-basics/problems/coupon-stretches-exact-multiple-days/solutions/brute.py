import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q, m = d[0], d[1], d[2]
    a = d[3:3 + n]
    for j in range(3 + n, 3 + n + 3 * q, 3):
        t, x, y = d[j:j + 3]
        if t == 1:
            a[x - 1] = y
            continue
        count = 0
        for s in range(x - 1, y):
            total = 0
            for e in range(s, y):
                total += a[e]
                if total % m == 0:
                    count += 1
        print(count)


main()
