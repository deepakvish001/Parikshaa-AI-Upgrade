import sys


def storm_report(n, lines, failed):
    # lines is a list of (u, v, w), failed a list of line numbers. Return a list of (cut, total).
    INF = 10 ** 12
    d = [[INF] * n for _ in range(n)]
    for i in range(n):
        d[i][i] = 0
    down = set(failed)
    for number, (u, v, w) in enumerate(lines, 1):
        if number not in down and u != v and w < d[u - 1][v - 1]:
            d[u - 1][v - 1] = d[v - 1][u - 1] = w
    for k in range(n):
        dk = d[k]
        for i in range(n):
            via = d[i][k]
            if via < INF:
                d[i] = [x if x <= via + y else via + y for x, y in zip(d[i], dk)]
    cuts, totals = [], []
    for number in reversed(failed):
        cut = total = 0
        for x in range(n):
            tail = d[x][x + 1:]
            far = tail.count(INF)
            cut += far
            total += sum(tail) - far * INF
        cuts.append(cut)  # viz: count
        totals.append(total)
        u, v, w = lines[number - 1]
        a, b = d[u - 1][:], d[v - 1][:]
        for x in range(n):
            left, right = a[x] + w, b[x] + w
            d[x] = list(map(min, d[x], [left + y for y in b], [right + y for y in a]))  # viz: repair
    return list(zip(cuts, totals))[::-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    lines = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    failed = data[3 + 3 * m:]
    for cut, total in storm_report(n, lines, failed):
        print(cut, total)


main()
