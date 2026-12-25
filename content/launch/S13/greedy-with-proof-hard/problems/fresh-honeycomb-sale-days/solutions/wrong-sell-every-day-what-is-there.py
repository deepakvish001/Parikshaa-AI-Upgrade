import sys
from collections import deque


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, D = data[0], data[1]
    a, u, p = data[2:2 + n], data[2 + n:2 + 2 * n], data[2 + 2 * n:2 + 3 * n]
    stock = deque()
    income = 0
    for day in range(n):
        stock.append([day + D, a[day]])
        while stock and stock[0][0] < day:
            stock.popleft()
        want = u[day]
        while want and stock:
            take = min(want, stock[0][1])
            stock[0][1] -= take
            want -= take
            income += take * p[day]
            if stock[0][1] == 0:
                stock.popleft()
    print(income)


main()
