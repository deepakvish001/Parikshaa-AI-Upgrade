import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    cells = "".join(data[3:3 + n])
    rest = data[3 + n:]
    best = [(10**18, 0)] * (n * m)
    for i in range(k):
        r, c, t = (int(x) for x in rest[3 * i:3 * i + 3])
        start = (r - 1) * m + c - 1
        dist = {start: t}
        order = [start]
        for v in order:
            x, y = divmod(v, m)
            for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                u = a * m + b
                if 0 <= a < n and 0 <= b < m and cells[u] == "." and u not in dist:
                    dist[u] = dist[v] + 1
                    order.append(u)
        for v, when in dist.items():
            best[v] = min(best[v], (when, i + 1))
    count = [0] * (k + 1)
    for _, who in best:
        count[who] += 1
    print(*count[1:])


main()
