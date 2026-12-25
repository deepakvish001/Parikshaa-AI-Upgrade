import sys


def count_lots(n, series):
    # series has n numbers. Return how many stretches are complete lots.
    low = [0] * (4 * n)
    ways = [0] * (4 * n)
    add = [0] * (4 * n)

    def build(node, lo, hi):
        ways[node] = hi - lo + 1
        if lo < hi:
            mid = (lo + hi) // 2
            build(2 * node, lo, mid)
            build(2 * node + 1, mid + 1, hi)

    def change(node, lo, hi, l, r, v):
        if l <= lo and hi <= r:
            add[node] += v
            low[node] += v
            return
        mid = (lo + hi) // 2
        a, b = 2 * node, 2 * node + 1
        if l <= mid:
            change(a, lo, mid, l, r, v)
        if r > mid:
            change(b, mid + 1, hi, l, r, v)
        x, y = low[a], low[b]
        if x < y:
            low[node] = x + add[node]
            ways[node] = ways[a]
        elif y < x:
            low[node] = y + add[node]
            ways[node] = ways[b]
        else:
            low[node] = x + add[node]
            ways[node] = ways[a] + ways[b]

    build(1, 1, n)
    value = [0] + list(series)
    last_at = {}
    tops = []
    bottoms = []
    total = 0
    for r in range(1, n + 1):
        v = value[r]
        change(1, 1, n, last_at.get(v, 0) + 1, r, -1)  # viz: seen
        last_at[v] = r
        while tops and value[tops[-1]] <= v:
            j = tops.pop()
            left = tops[-1] if tops else 0
            change(1, 1, n, left + 1, j, v - value[j])
        tops.append(r)
        while bottoms and value[bottoms[-1]] >= v:
            j = bottoms.pop()
            left = bottoms[-1] if bottoms else 0
            change(1, 1, n, left + 1, j, value[j] - v)
        bottoms.append(r)
        total += ways[1]  # viz: count
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    series = [int(x) for x in data[1:n + 1]]
    print(count_lots(n, series))


main()
