import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    parent, toll, shares = [0, 0], [0, 0], [[], []]
    at = 2
    for _ in range(n - 1):
        parent.append(data[at])
        toll.append(data[at + 1])
        t = data[at + 2]
        shares.append(data[at + 3:at + 3 + t])
        at += 3 + t
    used = [0] * (n + 1)
    total = 0
    out = []
    for _ in range(m):
        best = [None] * (n + 1)
        way = [0] * (n + 1)
        for v in range(n, 1, -1):
            gain = (best[v] or 0) - toll[v]
            if used[v] < len(shares[v]):
                gain += shares[v][used[v]]
            up = parent[v]
            if best[up] is None or gain > best[up]:
                best[up] = gain
                way[up] = v
        total += best[1]
        out.append(total)
        v = way[1]
        while v:
            used[v] += 1
            v = way[v]
    print(*out)


main()
