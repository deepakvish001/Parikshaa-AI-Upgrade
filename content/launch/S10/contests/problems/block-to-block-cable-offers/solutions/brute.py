import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    cables = []
    for i in range(q):
        a, b, c, d, w = map(int, data[2 + 5 * i : 7 + 5 * i])
        for u in range(a, b + 1):
            for v in range(c, d + 1):
                if u != v:
                    cables.append((w, u, v))
    group = list(range(n + 1))
    total, parts = 0, n
    for w, u, v in sorted(cables):
        if group[u] != group[v]:
            old, new = group[u], group[v]
            group = [new if g == old else g for g in group]
            total += w
            parts -= 1
    print(total if parts == 1 else -1)


main()
