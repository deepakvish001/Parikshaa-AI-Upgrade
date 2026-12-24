import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    d = data[2:2 + n]
    rules = [(data[2 + n + 2 * i] - 1, data[3 + n + 2 * i] - 1) for i in range(m)]
    start = [0] * n
    changed = True
    while changed:
        changed = False
        for a, b in rules:
            if start[a] + d[a] > start[b]:
                start[b] = start[a] + d[a]
                changed = True
    print(max(start[i] + d[i] for i in range(n)))


main()
