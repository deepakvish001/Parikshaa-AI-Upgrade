import sys


def main():
    data = sys.stdin.read().split()
    n, m, s, t, k = [int(x) for x in data[:5]]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b = int(data[5 + 2 * i]), int(data[6 + 2 * i])
        near[a].append(b)
        near[b].append(a)
    ways = {(s, 0): 1}
    for step in range(k):
        grown = {}
        for (at, before), count in ways.items():
            for to in near[at]:
                if to != before:
                    grown[(to, at)] = (grown.get((to, at), 0) + count) % 1000000007
        ways = grown
        if not ways:
            break
    print(sum(c for (at, _), c in ways.items() if at == t) % 1000000007)


main()
