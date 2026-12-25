import sys


def procession_route(n, u, v, colour):
    # Return the lane numbers in walking order, or [] if there is no procession.
    m = len(u)
    gold = [[] for _ in range(n + 1)]
    silver = [[] for _ in range(n + 1)]
    for i in range(m):
        side = gold if colour[i] == "G" else silver
        side[u[i]].append(2 * i)
        side[v[i]].append(2 * i + 1)
    leader = list(range(m))

    def find(x):
        while leader[x] != x:
            leader[x] = leader[leader[x]]
            x = leader[x]
        return x

    mate = [0] * (2 * m)
    for s in range(1, n + 1):
        if len(gold[s]) != len(silver[s]):
            return []
        for g, t in zip(gold[s], silver[s]):
            leader[find(g >> 1)] = find(t >> 1)  # viz: tie
    walks = sum(1 for i in range(m) if find(i) == i)
    for s in range(1, n + 1):
        for g, t in zip(gold[s], silver[s]):
            mate[g] = t
            mate[t] = g
    label = [-1] * m

    def paint(start):
        end = start
        while True:
            label[end >> 1] = start >> 1
            end = mate[end ^ 1]
            if end == start:
                break

    for i in range(m):
        if label[i] < 0:
            paint(2 * i)
    for s in range(1, n + 1):
        g, t = gold[s], silver[s]
        for i in range(1, len(g)):
            if label[g[0] >> 1] != label[g[i] >> 1]:
                x, y = t[0], t[i]
                t[0], t[i] = y, x
                mate[g[0]], mate[y] = y, g[0]
                mate[g[i]], mate[x] = x, g[i]
                paint(g[0])
                walks -= 1  # viz: swap
    if walks != 1:
        return []
    for s in range(1, n + 1):
        for g, t in zip(gold[s], silver[s]):
            mate[g] = t
            mate[t] = g
    order = []
    end = 0
    while True:
        order.append((end >> 1) + 1)  # viz: step
        end = mate[end ^ 1]
        if end == 0:
            return order


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    u = [int(x) for x in data[2 : 2 + 3 * m : 3]]
    v = [int(x) for x in data[3 : 2 + 3 * m : 3]]
    colour = data[4 : 2 + 3 * m : 3]
    order = procession_route(n, u, v, colour)
    if order:
        print(*order)
    else:
        print(-1)


main()
