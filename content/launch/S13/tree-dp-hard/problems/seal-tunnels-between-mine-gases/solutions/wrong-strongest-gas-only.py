import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    gas = [0] + data[1:n + 1]
    up = [0, 0] + data[n + 1::2]
    w = [0, 0] + data[n + 2::2]
    pulls = [{} for _ in range(n + 1)]
    total = 0
    for v in range(n, 0, -1):
        mine = pulls[v]
        kind = gas[v] or (max(mine, key=mine.get) if mine else 0)
        total += sum(mine.values()) - mine.get(kind, 0)
        if v > 1 and kind:
            above = pulls[up[v]]
            weight = w[v] if gas[v] else min(w[v], mine[kind])
            above[kind] = above.get(kind, 0) + weight
    print(total)


main()
