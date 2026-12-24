import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:2 + n]]
    rest = data[2 + n:]
    rules = [(int(rest[2 * i]) - 1, int(rest[2 * i + 1]) - 1) for i in range(m)]
    start = [0] * n
    for _ in range(n + 1):
        changed = False
        for u, v in rules:
            if start[u] + t[u] > start[v]:
                start[v] = start[u] + t[u]
                changed = True
        if not changed:
            print(max(start[i] + t[i] for i in range(n)))
            return
    print(-1)


main()
