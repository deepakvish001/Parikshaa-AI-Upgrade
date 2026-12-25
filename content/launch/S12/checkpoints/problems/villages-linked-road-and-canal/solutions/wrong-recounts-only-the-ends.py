import sys


def linked_pairs(n, links):
    # links has (t, u, v) for each day. Return the number of twin pairs after each day.
    label = [list(range(n + 1)) for _ in range(2)]
    members = [[[v] for v in range(n + 1)] for _ in range(2)]
    base = n + 1
    count = {v * base + v: 1 for v in range(1, n + 1)}
    total = 0
    out = []
    road, canal = label
    for t, u, v in links:
        side = t - 1
        mine = label[side]
        a, b = mine[u], mine[v]
        if a != b:
            group = members[side]
            if len(group[a]) < len(group[b]):
                a, b = b, a
            for x in group[b]:
                if x != u and x != v:
                    mine[x] = a
                    continue
                old = road[x] * base + canal[x]
                left = count[old] - 1
                count[old] = left
                total -= left
                mine[x] = a
                new = road[x] * base + canal[x]
                have = count.get(new, 0)
                total += have
                count[new] = have + 1
            group[a].extend(group[b])
            group[b] = []
        out.append(total)  # viz: day
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    links = list(zip(data[2::3], data[3::3], data[4::3]))
    print("\n".join(map(str, linked_pairs(data[0], links))))


main()
