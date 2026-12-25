import sys


def cheapest_awnings(p, q, nr, nb, sr, sb, a, b, c):
    # north i costs nr[i] or nb[i], south j costs sr[j] or sb[j]; crossing k fines c[k] for equal colours.
    source, sink = 0, p + q + 1
    head = [[] for _ in range(sink + 1)]
    to, cap = [], []

    def join(x, y, forward, backward):
        head[x].append(len(to))
        to.append(y)
        cap.append(forward)
        head[y].append(len(to))
        to.append(x)
        cap.append(backward)

    for i in range(p):
        join(source, i + 1, nb[i], 0)
        join(i + 1, sink, nr[i], 0)
    for j in range(q):
        join(source, p + j + 1, sr[j], 0)
        join(p + j + 1, sink, sb[j], 0)
    for x, y, fine in zip(a, b, c):
        join(x, p + y, fine, fine)

    level = [0] * (sink + 1)
    at = [0] * (sink + 1)

    def push(x, limit):
        if x == sink:
            return limit
        while at[x] < len(head[x]):
            e = head[x][at[x]]
            y = to[e]
            if cap[e] and level[y] == level[x] + 1:
                got = push(y, min(limit, cap[e]))
                if got:
                    cap[e] -= got
                    cap[e ^ 1] += got
                    return got
            at[x] += 1
        return 0

    total = 0
    while True:
        level[:] = [-1] * (sink + 1)
        level[source] = 0
        order = [source]
        for x in order:
            for e in head[x]:
                if cap[e] and level[to[e]] < 0:
                    level[to[e]] = level[x] + 1
                    order.append(to[e])
        if level[sink] < 0:
            return total
        at[:] = [0] * (sink + 1)
        while True:
            got = push(source, 1 << 60)
            if not got:
                break
            total += got  # viz: push


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    p, q = data[0], data[1]
    nr = data[3:3 + p]
    nb = data[3 + p:3 + 2 * p]
    sr = data[3 + 2 * p:3 + 2 * p + q]
    sb = data[3 + 2 * p + q:3 + 2 * p + 2 * q]
    rest = data[3 + 2 * p + 2 * q:]
    print(cheapest_awnings(p, q, nr, nb, sr, sb, rest[0::3], rest[1::3], rest[2::3]))


main()
