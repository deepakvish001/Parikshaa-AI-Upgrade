import sys


def main():
    sys.setrecursionlimit(100000)
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, k, s = data[0], data[1], data[2], data[3]
    t = [0] + data[4:4 + n]
    at = 4 + n
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        near[data[at + 2 * i]].append(data[at + 2 * i + 1])
    ready = set(data[at + 2 * m:at + 2 * m + k])
    must = set()

    def finish(v):
        if v in ready:
            return 0
        must.add(v)
        best = 0
        for u in near[v]:
            best = max(best, finish(u))
        return best + t[v]

    many = finish(s)
    print(sum(t[v] for v in must), many)


main()
