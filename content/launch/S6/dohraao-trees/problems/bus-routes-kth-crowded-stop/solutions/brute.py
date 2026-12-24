import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    r = [0] + [int(x) for x in data[2:n + 2]]
    up = [0, 0] + [int(x) for x in data[n + 2:]]
    bags = [[] for _ in range(n + 1)]
    for v in range(1, n + 1):
        at = v
        while at:
            bags[at].append(r[v])
            at = up[at]
    out = []
    for v in range(1, n + 1):
        bags[v].sort()
        out.append(bags[v][-k] if len(bags[v]) >= k else -1)
    print(*out)


main()
