import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    at = 3
    lines = []
    for _ in range(m):
        w, k = data[at:at + 2]
        lines.append((w, [x - 1 for x in data[at + 2:at + 2 + k]]))
        at += 2 + k
    price = [[None] * n for _ in range(n)]
    for group in range(1, 2 ** n - 1):
        total = 0
        for w, stops in lines:
            for i, a in enumerate(stops):
                b = stops[i - len(stops) + 1]
                if group >> a & 1 and not group >> b & 1:
                    total += w
        for a in range(n):
            for b in range(n):
                if group >> a & 1 and not group >> b & 1:
                    if price[a][b] is None or total < price[a][b]:
                        price[a][b] = total
    out = []
    for x in data[at:]:
        out.append(sum(1 for a in range(n) for b in range(n) if a != b and price[a][b] <= x))
    print(*out)


main()
