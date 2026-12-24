import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, cap = data[0], data[1], data[2]
    a = [data[3 + i * m: 3 + (i + 1) * m] for i in range(n)]
    best = [cap + 1]

    def works(route, money):
        for x in route:
            money = min(cap, money + x)
            if money < 0:
                return False
        return True

    def walk(i, j, route):
        route = route + [a[i][j]]
        if i == n - 1 and j == m - 1:
            lo, hi = 0, cap + 1
            while lo < hi:
                mid = (lo + hi) // 2
                if works(route, mid):
                    hi = mid
                else:
                    lo = mid + 1
            best[0] = min(best[0], lo)
            return
        if i + 1 < n:
            walk(i + 1, j, route)
        if j + 1 < m:
            walk(i, j + 1, route)

    walk(0, 0, [])
    print(best[0] if best[0] <= cap else -1)


main()
