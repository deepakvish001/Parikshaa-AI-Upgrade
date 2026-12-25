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
    for v in range(1, n + 1):
        values = sorted(below[v])
        gaps = [values[i + 1] - values[i] for i in range(len(values) - 1)]
        if gaps:
            d = min(gaps)
            print(d, gaps.count(d))
        else:
            print(0, 0)


main()
