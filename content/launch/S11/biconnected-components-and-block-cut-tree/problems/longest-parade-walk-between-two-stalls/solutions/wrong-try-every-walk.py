import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(data), next(data), next(data)
    near = [[] for _ in range(n + 1)]
    for _ in range(m):
        a, b, w = next(data), next(data), next(data)
        near[a].append((b, w))
        near[b].append((a, w))

    def walk(at, end, seen):
        if at == end:
            return 0
        best = -10**18
        for to, w in near[at]:
            if to not in seen:
                seen.add(to)
                best = max(best, w + walk(to, end, seen))
                seen.remove(to)
        return best

    for _ in range(q):
        u, v = next(data), next(data)
        print(walk(u, v, {u}))


main()
