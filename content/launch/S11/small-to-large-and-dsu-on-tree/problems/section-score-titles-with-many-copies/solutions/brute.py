import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:n]]
    title = [0] + [int(x) for x in data[n:2 * n]]
    copies = [0] + [int(x) for x in data[2 * n:]]
    total = [dict() for _ in range(n + 1)]
    for v in range(1, n + 1):
        at = v
        while at:
            total[at][title[v]] = total[at].get(title[v], 0) + copies[v]
            at = parent[at]
    out = []
    for v in range(1, n + 1):
        score = 0
        for i, c in enumerate(sorted(total[v].values(), reverse=True), 1):
            if c >= i:
                score = i
        out.append(score)
    print(*out)


main()
