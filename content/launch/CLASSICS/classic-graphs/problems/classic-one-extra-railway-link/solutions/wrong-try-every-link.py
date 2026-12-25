import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    links = [(data[2 * i + 1], data[2 * i + 2]) for i in range(n)]
    for drop in range(n - 1, -1, -1):
        out = [[] for _ in range(n + 1)]
        coming = [0] * (n + 1)
        for i, (u, v) in enumerate(links):
            if i != drop:
                out[u].append(v)
                coming[v] += 1
        heads = [s for s in range(1, n + 1) if coming[s] == 0]
        if len(heads) != 1 or max(coming) > 1:
            continue
        seen = {heads[0]}
        todo = [heads[0]]
        while todo:
            u = todo.pop()
            for v in out[u]:
                if v not in seen:
                    seen.add(v)
                    todo.append(v)
        if len(seen) == n:
            print(*links[drop])
            return


main()
