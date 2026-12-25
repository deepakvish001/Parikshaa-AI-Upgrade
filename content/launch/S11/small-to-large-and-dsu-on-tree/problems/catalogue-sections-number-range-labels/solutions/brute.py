import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:n]]
    num = [0] + [int(x) for x in data[n:]]
    below = [[] for _ in range(n + 1)]
    for v in range(1, n + 1):
        at = v
        while at:
            below[at].append(num[v])
            at = parent[at]
    out = []
    for v in range(1, n + 1):
        values = sorted(set(below[v]))
        ranges = 0
        for i, x in enumerate(values):
            if i == 0 or values[i - 1] != x - 1:
                ranges += 1
        out.append(ranges)
    print(*out)


main()
