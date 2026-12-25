import sys


def main():
    data = sys.stdin.read().split()
    n, m, limit = map(int, data[:3])
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b, c = map(int, data[3 + 3 * i:6 + 3 * i])
        near[a].append((b, c))
        near[b].append((a, c))
    best = [-1]
    seen = [False] * (n + 1)
    tolls = []

    def walk(at):
        if at == n:
            value = sum(sorted(tolls, reverse=True)[:limit])
            if best[0] < 0 or value < best[0]:
                best[0] = value
            return
        seen[at] = True
        for to, toll in near[at]:
            if not seen[to]:
                tolls.append(toll)
                walk(to)
                tolls.pop()
        seen[at] = False

    walk(1)
    print(best[0])


main()
