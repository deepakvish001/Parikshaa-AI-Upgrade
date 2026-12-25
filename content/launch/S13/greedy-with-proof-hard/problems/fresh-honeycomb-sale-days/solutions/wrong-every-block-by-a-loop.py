import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, D = data[0], data[1]
    a, u, p = data[2:2 + n], data[2 + n:2 + 2 * n], data[2 + 2 * n:2 + 3 * n]
    end, start = [], []
    run = 0
    for i in range(n):
        run += a[i]
        end.append(run)
        start.append(-end[i - D - 1] if i > D else 0)
    income = 0
    for day in sorted(range(n), key=lambda i: -p[i]):
        sold = min(u[day], min(end[day:]) + min(start[:day + 1]))
        income += sold * p[day]
        for r in range(day, n):
            end[r] -= sold
        for l in range(day + 1, n):
            start[l] += sold
    print(income)


main()
