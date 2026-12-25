import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    reports = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    found = []
    for skip in range(m):
        near = [[] for _ in range(n + 1)]
        for j, (a, b, d) in enumerate(reports):
            if j != skip:
                near[a].append((b, d))
                near[b].append((a, -d))
        height = [None] * (n + 1)
        good = True
        for start in range(1, n + 1):
            if height[start] is not None:
                continue
            height[start] = 0
            todo = [start]
            while todo and good:
                u = todo.pop()
                for v, d in near[u]:
                    if height[v] is None:
                        height[v] = height[u] + d
                        todo.append(v)
                    elif height[v] != height[u] + d:
                        good = False
                        break
            if not good:
                break
        if good:
            found.append(skip + 1)
    print(len(found))
    if found:
        print(*found)


main()
