import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n, s, e = data[:4]
    a = data[4 : 4 + m]
    u = data[4 + m : 3 + 2 * m]
    d = data[3 + 2 * m : 2 + 3 * m]
    now = [0] * m
    now[s - 1] = 1
    for _ in range(n):
        after = [now[i] * a[i] for i in range(m)]
        for i in range(m - 1):
            after[i + 1] += now[i] * u[i]
            after[i] += now[i + 1] * d[i]
        now = [x % 998244353 for x in after]
    print(now[e - 1])


main()
