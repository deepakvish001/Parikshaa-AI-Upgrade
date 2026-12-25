import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    v = d[2:2 + n]
    for k in range(q):
        t, a, b = d[2 + n + 3 * k:5 + n + 3 * k]
        if t == 1:
            v[a - 1] = b
        else:
            total = 0
            for j in range(a - 1, b - 1):
                if v[j + 1] > v[j]:
                    total += 1
            print(total)


main()
