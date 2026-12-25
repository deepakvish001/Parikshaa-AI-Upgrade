import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    gas = data[1:n + 1]
    up = [0] + [x - 1 for x in data[n + 1::2]]
    w = [0] + data[n + 2::2]
    best = sum(w)
    for sealed in range(0, 1 << n, 2):
        cost = sum(w[i] for i in range(1, n) if sealed >> i & 1)
        if cost >= best:
            continue
        zone = list(range(n))
        kinds = {}
        good = True
        for i in range(n):
            if i and not sealed >> i & 1:
                zone[i] = zone[up[i]]
            if gas[i] and kinds.setdefault(zone[i], gas[i]) != gas[i]:
                good = False
                break
        if good:
            best = cost
    print(best)


main()
