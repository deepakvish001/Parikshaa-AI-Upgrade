import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    stock, price = data[1:n + 1], data[n + 1:2 * n + 1]
    bad = -10**15
    f = [[x * price[i] for x in range(stock[i] + 1)] for i in range(n)]
    for i in range(n - 1, 0, -1):
        up, toll, low, high = data[2 * n + 4 * i - 3:2 * n + 4 * i + 1]
        mine = [v - toll * x if low <= x <= high else bad for x, v in enumerate(f[i])]
        old = f[up - 1]
        new = [bad] * (len(old) + len(mine) - 1)
        for x, a in enumerate(old):
            for y, b in enumerate(mine):
                if a > bad // 2 and b > bad // 2:
                    new[x + y] = max(new[x + y], a + b)
        f[up - 1] = new
    best = max(f[0])
    print(best if best > bad // 2 else "IMPOSSIBLE")


main()
