import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, D = data[0], data[1]
    a, u, p = data[2:2 + n], data[2 + n:2 + 2 * n], data[2 + 2 * n:2 + 3 * n]
    income = 0
    for day in sorted(range(n), key=lambda i: -p[i]):
        want = u[day]
        i = day
        while want and i >= 0 and i >= day - D and i > day - 500:
            take = min(want, a[i])
            a[i] -= take
            want -= take
            income += take * p[day]
            i -= 1
    print(income)


main()
