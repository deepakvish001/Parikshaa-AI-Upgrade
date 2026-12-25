import sys


def lesson_costs(h, s, t):
    # h, s, t are 0-indexed lists of the same length. Return the list of costs.
    n = len(h)
    xs = sorted(set(t[1:]))
    size = len(xs)
    slope = [0] * (4 * size + 4)
    base = [1 << 62] * (4 * size + 4)
    place = {x: i for i, x in enumerate(xs)}
    cost = [0] * n
    log = []
    stack, marks = [], []
    for i in range(n):
        if i:
            x, pos = t[i], place[t[i]]
            node, lo, hi = 1, 0, size - 1
            best = 1 << 62
            while True:
                value = slope[node] * x + base[node]
                if value < best:
                    best = value
                if lo == hi:
                    break
                mid = (lo + hi) // 2
                if pos <= mid:
                    node, hi = 2 * node, mid
                else:
                    node, lo = 2 * node + 1, mid + 1
            cost[i] = best
        while stack and h[stack[-1]] <= h[i]:
            stack.pop()
            mark = marks.pop()
            while len(log) > mark:
                node, m, b = log.pop()
                slope[node], base[node] = m, b
        stack.append(i)  # viz: push
        marks.append(len(log))
        if not size:
            continue
        m, b = s[i], cost[i]
        node, lo, hi = 1, 0, size - 1
        while True:
            mid = (lo + hi) // 2
            if m * xs[mid] + b < slope[node] * xs[mid] + base[node]:
                log.append((node, slope[node], base[node]))
                slope[node], base[node], m, b = m, b, slope[node], base[node]
            if lo == hi:
                break
            if m * xs[lo] + b < slope[node] * xs[lo] + base[node]:
                node, hi = 2 * node, mid
            elif m * xs[hi] + b < slope[node] * xs[hi] + base[node]:
                node, lo = 2 * node + 1, mid + 1
            else:
                break
    return cost


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*lesson_costs(data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:3 * n + 1]))


main()
