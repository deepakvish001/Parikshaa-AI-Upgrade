import sys


def main():
    data = sys.stdin.read().split()
    n, m, s, t, steps = [int(x) for x in data[:5]]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b = int(data[5 + 2 * i]), int(data[6 + 2 * i])
        near[a].append(b)
        near[b].append(a)
    states = {(0, s): 1}
    for _ in range(steps):
        new = {}
        for (before, at), ways in states.items():
            for to in near[at]:
                if to != before:
                    new[(at, to)] = (new.get((at, to), 0) + ways) % 1000000007
        states = new
    print(sum(w for (before, at), w in states.items() if at == t) % 1000000007)


main()
