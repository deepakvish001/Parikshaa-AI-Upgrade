import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    up = [0] + [int(x) for x in data[1:n + 1]]
    milk = [0] + [int(x) for x in data[n + 1:]]
    best = []
    for s in range(1, n + 1):
        seen = set()
        at, total = s, 0
        while at not in seen:
            seen.add(at)
            total += milk[at]
            at = up[at]
        best.append((-total, s))
    total, s = min(best)
    print(s, -total)


main()
