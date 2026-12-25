import sys


def spare_hops(n, lines, walkways):
    # lines[i] lists the stations of line i, walkways is a list of (u, v). Return the count.
    k = len(lines)
    line, place = [0] * (n + 1), [0] * (n + 1)
    into, out, waiting = [[] for _ in range(n + 1)], [[] for _ in range(n + 1)], [0] * (n + 1)
    arrows = list(walkways)
    for i, stations in enumerate(lines):
        for j, v in enumerate(stations):
            line[v], place[v] = i, j
        arrows += zip(stations, stations[1:])
    for u, v in arrows:
        out[u].append(v)
        into[v].append(u)
        waiting[v] += 1
    order = [v for v in range(1, n + 1) if waiting[v] == 0]
    for u in order:
        for v in out[u]:
            waiting[v] -= 1
            if waiting[v] == 0:
                order.append(v)
    ends = [[] for _ in range(n + 1)]  # the arrows out of u, their ends in travel order
    for v in order:
        for u in into[v]:
            ends[u].append(v)
    far = n + 1
    first = [None] * (n + 1)  # first[u][i]: the earliest place on line i that u reaches
    spare = 0
    for u in reversed(order):
        mine = [far] * k
        for v in ends[u]:
            known = mine[line[v]]  # viz: arrow
            if known <= place[v]:
                spare += 1
            else:
                mine = list(map(min, mine, first[v]))
        mine[line[u]] = place[u]
        first[u] = mine
    return spare


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k, m = data[:3]
    at, lines = 3, []
    for _ in range(k):
        lines.append(data[at + 1:at + 1 + data[at]])
        at += 1 + data[at]
    print(spare_hops(n, lines, list(zip(data[at::2], data[at + 1::2]))))


main()
