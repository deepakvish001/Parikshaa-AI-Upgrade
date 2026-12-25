import sys


def best_sale(n, price):
    # price is a list of n prices. Return (trays, position of the sold item).
    big = 2 * 10**9
    low = [big] * (n + 2)
    second = [big] * (n + 2)
    where = [0] * (n + 2)
    for i in range(n - 1, -1, -1):
        value = price[i]
        a, b, at = low[i + 1], second[i + 1], where[i + 1]
        if value < a:
            a, b, at = value, a, i
        elif value < b:
            b = value
        low[i], second[i], where[i] = a, b, at
    add = [0] * (n + 1)
    top, next_top, top_at = 0, 0, -1
    for cut in range(1, n):
        value = price[cut - 1]
        if value > top:
            top, next_top, top_at = value, top, cut - 1
        elif value > next_top:
            next_top = value
        whole = top <= low[cut]  # viz: cut
        # sold item on the left of the cut: positions 0 .. cut - 2
        if whole:
            add[0] += 1
            add[cut - 1] -= 1
        elif next_top <= low[cut] and top_at < cut - 1 and top > next_top:
            add[top_at] += 1
            add[top_at + 1] -= 1
        # sold item on the right of the cut: positions cut .. n - 1
        if cut < n - 1:
            if whole:
                add[cut] += 1
                add[n] -= 1
            elif top <= second[cut] and second[cut] > low[cut]:
                add[where[cut]] += 1
                add[where[cut] + 1] -= 1
    best, sold, running = -1, 0, 0
    for i in range(n):
        running += add[i]
        if running > best:
            best, sold = running, i + 1
    return best + 1, sold


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(*best_sale(n, [int(x) for x in data[1:1 + n]]))


main()
