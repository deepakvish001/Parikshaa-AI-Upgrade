import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = data[:3]
    cut = 3 + 3 * m
    tunnels = sorted(zip(data[3:cut:3], data[4:cut:3], data[5:cut:3]))
    # (hardest, sum, last tunnel, version before)
    calm = [None] * (n + 1)
    blast = [None] * (n + 1)
    calm[1] = blast[1] = (0, 0, 0, None)

    def less(a, b):
        return b is None or a[:2] < b[:2]

    for u, v, w in tunnels:
        if calm[u] is None:
            continue
        if less(calm[u], blast[v]):
            blast[v] = calm[u]
        for best in (calm, blast):
            old = best[u]
            now = (max(old[0], w), old[1] + w, w, old)
            if less(now, best[v]):
                best[v] = now
    memo = {}
    for c, k in zip(data[cut::2], data[cut + 1::2]):
        if blast[c] is None:
            print(-1)
            continue
        if c not in memo:
            at, row = blast[c], []
            while at[3] is not None:
                row.append(at[2])
                at = at[3]
            row.sort(reverse=True)
            memo = {c: row}
        print(memo[c][k - 1] if k <= len(memo[c]) else 0)


main()
