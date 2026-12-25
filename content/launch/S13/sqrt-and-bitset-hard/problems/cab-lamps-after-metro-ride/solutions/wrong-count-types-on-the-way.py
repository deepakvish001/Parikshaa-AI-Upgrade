import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    kind = [0] + data[2:n + 2]
    up = [0, 0] + data[n + 2:2 * n + 1]
    at = 2 * n + 1
    for _ in range(q):
        what, x, y = data[at:at + 3]
        at += 3
        if what == 1:
            kind[x] = y
            continue
        above = [x]
        while above[-1] != 1:
            above.append(up[above[-1]])
        way = []
        while y not in above:
            way.append(y)
            y = up[y]
        way += above[:above.index(y) + 1]
        seen = {}
        for s in way:
            seen[kind[s]] = seen.get(kind[s], 0) + 1
        print(sum(f % 2 == 1 for f in seen.values()))


main()
