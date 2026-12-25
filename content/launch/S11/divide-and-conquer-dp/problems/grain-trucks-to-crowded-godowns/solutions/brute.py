import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, m = data[0], data[1]
    farms = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    big = 10**18
    dp = [0] + [big] * n
    for k in range(m):
        spot, room = data[2 + 2 * n + 2 * k], data[3 + 2 * n + 2 * k]
        new = [big] * (n + 1)
        for j in range(n + 1):
            load = 0
            cart = 0
            p = j
            while p >= 0:
                over = max(0, load - room)
                new[j] = min(new[j], dp[p] + cart + over * over)
                if p > 0:
                    x, w = farms[p - 1]
                    load += w
                    cart += w * abs(x - spot)
                p -= 1
        dp = new
    print(dp[n])


main()
