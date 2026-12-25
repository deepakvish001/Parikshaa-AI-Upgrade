import sys


def fewest_zones(a, d, queries):
    # queries holds pairs (l, r), 1-based. Return a list with one count per pair.
    n = len(a)
    top, bottom = [a], [a]
    half = 1
    while 2 * half <= n:
        row = top[-1]
        top.append([x if x > y else y for x, y in zip(row, row[half:])])
        row = bottom[-1]
        bottom.append([x if x < y else y for x, y in zip(row, row[half:])])
        half *= 2
    levels = len(top)
    step = [n] * (n + 1)
    for i in range(n):
        at, high, low = i, a[i], a[i]
        for k in range(levels - 1, -1, -1):
            if at + (1 << k) <= n:
                x, y = top[k][at], bottom[k][at]
                if x < high:
                    x = high
                if y > low:
                    y = low
                if x - y <= d:
                    at, high, low = at + (1 << k), x, y
        step[i] = at
    jump = [step]
    for k in range(1, levels):
        prev = jump[-1]
        jump.append([prev[j] for j in prev])
    zone = []
    at, number = 0, 0
    while at < n:
        zone += [number] * (step[at] - at)
        at = step[at]
        number += 1
    return [zone[r - 1] - zone[l - 1] + 1 for l, r in queries]
    out = []
    for l, r in queries:
        at, ans = l - 1, 1
        for k in range(levels - 1, -1, -1):
            if jump[k][at] <= r - 1:
                at = jump[k][at]
                ans += 1 << k
        out.append(ans)  # viz: ans
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, d = data[0], data[1], data[2]
    a = data[3:3 + n]
    queries = [(data[3 + n + 2 * i], data[4 + n + 2 * i]) for i in range(q)]
    print("\n".join(map(str, fewest_zones(a, d, queries))))


main()
