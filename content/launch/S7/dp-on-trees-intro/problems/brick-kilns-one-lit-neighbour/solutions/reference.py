import sys


def most_bricks(n, parent, bricks):
    # parent[i] for i = 2..n, bricks[i] for i = 1..n.
    off = [0] * (n + 1)
    alone = bricks[:]
    pair = [-10**12] * (n + 1)
    for v in range(n, 1, -1):
        p = parent[v]
        off[p] += max(off[v], alone[v], pair[v])
        pair[p] = max(pair[p] + off[v], alone[p] + alone[v])  # viz: merge
        alone[p] += off[v]
    return max(off[1], alone[1], pair[1])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    bricks = [0] + data[1:1 + n]
    parent = [0, 0] + data[1 + n:]
    print(most_bricks(n, parent, bricks))


main()
