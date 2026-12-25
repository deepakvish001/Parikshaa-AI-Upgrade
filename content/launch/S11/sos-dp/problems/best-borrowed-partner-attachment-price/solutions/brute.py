import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a, f, v = data[2:2 + n], data[2 + n:2 + 2 * n], data[2 + 2 * n:]
    out = []
    for i in range(n):
        best = -1
        for j in range(n):
            if f[j] != f[i] and a[i] & a[j] == 0 and v[j] > best:
                best = v[j]
        out.append(best)
    print(*out)


main()
