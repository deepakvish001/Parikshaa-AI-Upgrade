import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q, c = d[0], d[1], d[2]
    s = d[3:3 + n]
    w = d[3 + n:3 + 2 * n]
    p = 3 + 2 * n
    for _ in range(q):
        t, a, b, e = d[p:p + 4]
        p += 4
        if t == 1:
            s[a - 1], w[a - 1] = b, e
        else:
            print(max(s[i] + w[j] - c * (j - i) for i in range(a - 1, b) for j in range(i + 1, b)))


main()
