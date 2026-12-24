import sys


def even_bridge(n, parent, people):
    # parent[i] for i = 2..n, people[i] for i = 1..n. Return (bridge, gap).
    total = [1] * (n + 1)
    for v in range(n, 1, -1):
        total[parent[v]] += total[v]  # viz: add
    best, gap = 0, None
    for v in range(2, n + 1):
        d = abs(total[1] - 2 * total[v])
        if gap is None or d < gap:
            best, gap = v, d
    return best, gap


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    people = [0] + data[1:1 + n]
    parent = [0, 0] + data[1 + n:]
    print(*even_bridge(n, parent, people))


main()
