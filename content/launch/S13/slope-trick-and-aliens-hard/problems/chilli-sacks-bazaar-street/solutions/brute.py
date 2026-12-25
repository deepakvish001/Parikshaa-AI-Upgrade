import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    stock, low, high = data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:3 * n + 1]
    right, left = data[3 * n + 1:4 * n], data[4 * n:5 * n - 1]
    everything = sum(stock)
    best = {0: 0}
    now = 0
    for i in range(n):
        now += stock[i]
        after = {}
        for x, cost in best.items():
            for own in range(low[i], high[i] + 1):
                y = x + own
                if y > everything:
                    break
                pay = cost
                if i < n - 1:
                    pay += (now - y) * right[i] if y < now else (y - now) * left[i]
                if y not in after or pay < after[y]:
                    after[y] = pay
        best = after
    print(best.get(everything, -1))


main()
