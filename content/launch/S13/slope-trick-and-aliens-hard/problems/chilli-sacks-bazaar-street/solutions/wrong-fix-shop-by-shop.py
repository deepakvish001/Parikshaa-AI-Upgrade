import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    stock, low, high = data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:3 * n + 1]
    right, left = data[3 * n + 1:4 * n], data[4 * n:5 * n - 1]
    total = sum(stock)
    if not sum(low) <= total <= sum(high):
        print(-1)
        return
    least, most = sum(low), sum(high)
    done = now = cost = 0
    for i in range(n - 1):
        now += stock[i]
        least -= low[i]
        most -= high[i]
        x = min(max(now, done + low[i], total - most), done + high[i], total - least)
        cost += (now - x) * right[i] if x < now else (x - now) * left[i]
        done = x
    print(cost)


main()
