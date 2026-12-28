import sys


def audit_shelves(views, shelves, watched):
    n, m, k = len(views), len(shelves), len(shelves[0])
    left, order = list(range(n)), []
    while left:
        top = left[0]
        for f in left:
            if views[f] > views[top]:
                top = f
        order.append(top)
        left.remove(top)
    head, got = [], 0
    for f in order:
        if got * 2 >= sum(views):
            break
        head.append(f)
        got += views[f]
    hits = lazy = 0
    good = whole = 0.0
    for v in range(m):
        weight = 1.0 / (1 + views[watched[v]])
        whole += weight
        if watched[v] in shelves[v]:
            hits += 1
            good += weight
        if watched[v] in order[:k]:
            lazy += 1
    shown = sum(1 for f in range(n) if any(f in row for row in shelves))
    places = sum(1 for row in shelves for f in row if f in head)
    return hits / m, good / whole, shown / n, places / (m * k), lazy / m


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m, k = data[at:at + 3]
        at += 3
        views = data[at:at + n]
        at += n
        shelves = [data[at + r * k:at + r * k + k] for r in range(m)]
        at += m * k
        watched = data[at:at + m]
        at += m
        print(" ".join("%.6f" % x for x in audit_shelves(views, shelves, watched)))


main()
