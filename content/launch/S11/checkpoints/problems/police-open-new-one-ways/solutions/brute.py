import sys


def main():
    from itertools import combinations_with_replacement
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    streets = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    nodes = sorted({x for s in streets for x in s})
    pairs = [(a, b) for a in nodes for b in nodes if a != b]

    def walkable(edges):
        reach = {edges[0][0]}
        for _ in range(len(nodes)):
            for u, v in edges:
                if u in reach or v in reach:
                    reach.add(u)
                    reach.add(v)
        if len(reach) != len(nodes):
            return False
        balance = {x: 0 for x in nodes}
        for u, v in edges:
            balance[u] += 1
            balance[v] -= 1
        return sum(b for b in balance.values() if b > 0) <= 1

    extra = 0
    while True:
        for more in combinations_with_replacement(pairs, extra):
            if walkable(streets + list(more)):
                print(extra)
                return
        extra += 1


main()
