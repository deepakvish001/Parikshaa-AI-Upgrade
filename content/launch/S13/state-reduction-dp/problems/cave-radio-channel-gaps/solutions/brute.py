import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    power = [0] + data[1:n + 1]
    near = [[] for _ in range(n + 1)]
    high = 1
    for i in range(n - 1):
        u, v, gap = data[n + 1 + 3 * i:n + 4 + 3 * i]
        near[u].append((v, gap))
        near[v].append((u, gap))
        high += 2 * gap

    def solve(v, parent):
        rows = [(solve(u, v), gap) for u, gap in near[v] if u != parent]
        out = {}
        for c in range(1, high + 1):
            total = power[v] * c
            for row, gap in rows:
                total += min((x for d, x in row.items() if abs(c - d) >= gap), default=10**18)
            out[c] = total
        return out

    print(min(solve(1, 0).values()))


main()
