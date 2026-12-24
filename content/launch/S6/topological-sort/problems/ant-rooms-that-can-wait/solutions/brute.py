import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:2 + n]]
    rest = data[2 + n:]
    rules = [(int(rest[2 * i]) - 1, int(rest[2 * i + 1]) - 1) for i in range(m)]
    start = [0] * n
    changed = True
    while changed:
        changed = False
        for u, v in rules:
            if start[u] + t[u] > start[v]:
                start[v] = start[u] + t[u]
                changed = True
    total = max(start[i] + t[i] for i in range(n))
    end = [total] * n
    changed = True
    while changed:
        changed = False
        for u, v in rules:
            if end[v] - t[v] < end[u]:
                end[u] = end[v] - t[v]
                changed = True
    print(*[end[i] - t[i] - start[i] for i in range(n)])


main()
