import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    roads = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    adj = [[] for _ in range(n + 1)]
    for e, (u, v) in enumerate(roads):
        adj[u].append((v, e))
        adj[v].append((u, e))

    def joined(a, b, first, second):
        seen = {a}
        todo = [a]
        while todo:
            x = todo.pop()
            for y, e in adj[x]:
                if e != first and e != second and y not in seen:
                    seen.add(y)
                    todo.append(y)
        return b in seen

    lifeline = [not joined(u, v, e, e) for e, (u, v) in enumerate(roads)]
    out = []
    for i in range(m):
        total = 0
        for j, (u, v) in enumerate(roads):
            if j != i and not lifeline[j] and not joined(u, v, i, j):
                total += 1
        out.append(total)
    print(*out)


main()
