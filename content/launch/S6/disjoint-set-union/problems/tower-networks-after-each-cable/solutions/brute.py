import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        near[a].append(b)
        near[b].append(a)
        seen = [False] * (n + 1)
        groups = 0
        for s in range(1, n + 1):
            if seen[s]:
                continue
            groups += 1
            seen[s] = True
            todo = [s]
            while todo:
                u = todo.pop()
                for v in near[u]:
                    if not seen[v]:
                        seen[v] = True
                        todo.append(v)
        print(groups)


main()
