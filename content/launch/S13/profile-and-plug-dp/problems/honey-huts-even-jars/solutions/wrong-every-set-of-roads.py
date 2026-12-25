import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    jars = data[2:2 + n * m]
    rest = iter(data[2 + n * m:])
    roads = []
    for i in range(n):
        for j in range(m - 1):
            roads.append((next(rest), i * m + j, i * m + j + 1))
    for i in range(n - 1):
        for j in range(m):
            roads.append((next(rest), i * m + j, i * m + m + j))
    roads = [x for x in roads if x[0] >= 0]
    best = -1
    for pick in range(1 << len(roads)):
        price = 0
        group = list(range(n * m))
        for k, (p, u, v) in enumerate(roads):
            if pick >> k & 1:
                price += p
                a, b = group[u], group[v]
                if a != b:
                    group = [a if g == b else g for g in group]
        if best >= 0 and price >= best:
            continue
        total = {}
        for g, x in zip(group, jars):
            total[g] = total.get(g, 0) + x
        if all(t % 2 == 0 for t in total.values()):
            best = price
    print(best)


main()
