import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p = data[0], data[1]
    orders = [(data[3 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    orders.sort(reverse=True)
    used = [False] * (2 * n + 3)
    total = 0
    for v, d in orders:
        day = min(d, 2 * n + 2)
        while day > 0 and (used[day] or day % p == 0):
            day -= 1
        if day > 0:
            used[day] = True
            total += v
    print(total)


main()
