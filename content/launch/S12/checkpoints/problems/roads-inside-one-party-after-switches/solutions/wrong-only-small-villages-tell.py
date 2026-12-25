import sys


def friendly_roads(party, roads, changes):
    # party[0] is unused. Return the number of friendly roads after each change (v, p).
    n = len(party) - 1
    party = list(party)
    near = [[] for _ in range(n + 1)]
    for u, v in roads:
        near[u].append(v)
        near[v].append(u)
    limit = int(len(roads) ** 0.5)
    table = [None] * (n + 1)
    for v in range(1, n + 1):
        if len(near[v]) > limit:
            table[v] = [0] * 51
            for u in near[v]:
                table[v][party[u]] += 1
    bigs = [[u for u in near[v] if table[u]] for v in range(n + 1)]
    same = sum(1 for u, v in roads if party[u] == party[v])
    out = []
    for v, p in changes:
        old = party[v]
        if table[v]:
            gain = table[v][p] - table[v][old]
        else:
            gain = 0
            for u in near[v]:
                gain += (party[u] == p) - (party[u] == old)
        same += gain  # viz: change
        party[v] = p
        for u in ([] if table[v] else bigs[v]):
            table[u][old] -= 1
            table[u][p] += 1  # viz: tell
        out.append(same)
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    party = [0] + data[3:3 + n]
    at = 3 + n
    roads = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(m)]
    at += 2 * m
    changes = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(q)]
    print(*friendly_roads(party, roads, changes), sep="\n")


main()
