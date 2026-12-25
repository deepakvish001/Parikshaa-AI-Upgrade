import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    a = d[2:2 + n]
    for j in range(2 + n, 2 + n + 3 * q, 3):
        t, x, y = d[j:j + 3]
        if t == 1:
            a[x - 1] = y
            continue
        charge, answer = y, -1
        for k in range(x - 1, n):
            charge += a[k]
            if charge < 0:
                answer = k + 1
                break
        print(answer)


main()
