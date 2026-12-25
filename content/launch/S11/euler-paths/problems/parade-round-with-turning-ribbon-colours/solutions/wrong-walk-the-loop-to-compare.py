import sys


def alternating_round(n, lanes):
    # lanes[i] = (a, b, colour) is lane i + 1. Return the lane numbers of a round, or [].
    m = len(lanes)
    red = [[] for _ in range(n + 1)]
    blue = [[] for _ in range(n + 1)]
    for i, (a, b, colour) in enumerate(lanes):
        side = red if colour == "R" else blue
        side[a].append(2 * i)
        side[b].append(2 * i + 1)
    mate = [0] * (2 * m)
    root = list(range(m))

    def find(x):
        while root[x] != x:
            root[x] = root[root[x]]
            x = root[x]
        return x

    for v in range(1, n + 1):
        if len(red[v]) != len(blue[v]):
            return []
        for r, b in zip(red[v], blue[v]):
            mate[r] = b
            mate[b] = r
            root[find(r >> 1)] = find(b >> 1)
    for v in range(1, n + 1):
        for k in range(1, len(red[v])):
            first, r = red[v][0], red[v][k]
            step, apart = first, True
            while True:
                if step >> 1 == r >> 1:
                    apart = False
                    break
                step = mate[step ^ 1]
                if step == first:
                    break
            if apart:
                partner, other = mate[first], mate[r]
                mate[first], mate[other] = other, first
                mate[r], mate[partner] = partner, r
                root[find(r >> 1)] = find(first >> 1)
    home = find(0)
    if any(find(i) != home for i in range(m)):
        return []
    order = []
    end = 0
    while True:
        order.append((end >> 1) + 1)  # viz: step
        end = mate[end ^ 1]
        if end == 0:
            break
    return order


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    lanes = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), data[4 + 3 * i]) for i in range(m)]
    order = alternating_round(n, lanes)
    if order:
        print("YES")
        print(*order)
    else:
        print("NO")


main()
