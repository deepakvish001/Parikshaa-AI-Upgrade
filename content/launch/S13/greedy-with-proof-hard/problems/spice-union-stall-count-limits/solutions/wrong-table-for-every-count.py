import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    gain = [0] + data[n + 1:2 * n + 1]
    rule = {}
    for j in range(m):
        v, lo, hi = data[2 * n + 1 + 3 * j:2 * n + 4 + 3 * j]
        rule[v] = (lo, hi)
    bad = float("-inf")
    table = [[0, gain[v]] for v in range(n + 1)]
    table[0] = [0]
    for v in range(n, 0, -1):
        if v in rule:
            lo, hi = rule[v]
            table[v] = [x if lo <= k <= hi else bad for k, x in enumerate(table[v])]
        up, down = table[parent[v]], table[v]
        new = [bad] * (len(up) + len(down) - 1)
        for i, x in enumerate(up):
            if x != bad:
                for j, y in enumerate(down):
                    if x + y > new[i + j]:
                        new[i + j] = x + y
        table[parent[v]] = new
        table[v] = None
    best = max(table[0])
    print("IMPOSSIBLE" if best == bad else best)


main()
