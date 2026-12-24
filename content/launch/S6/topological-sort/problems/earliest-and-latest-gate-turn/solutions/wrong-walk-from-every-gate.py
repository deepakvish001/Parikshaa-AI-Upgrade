def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    after = [[] for _ in range(n + 1)]
    before = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        after[u].append(v)
        before[v].append(u)

    def reached(start, edges):
        seen = [False] * (n + 1)
        seen[start] = True
        stack = [start]
        total = 0
        while stack:
            x = stack.pop()
            for y in edges[x]:
                if not seen[y]:
                    seen[y] = True
                    stack.append(y)
                    total += 1
        return total

    for g in range(1, n + 1):
        print(reached(g, before) + 1, n - reached(g, after))


import sys

main()
