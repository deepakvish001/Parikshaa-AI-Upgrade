import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = int(data[3 + 2 * i]), int(data[4 + 2 * i])
        near[u].append(v)
        near[v].append(u)
        seen = {u}
        todo = [u]
        while todo:
            x = todo.pop()
            for y in near[x]:
                if y not in seen:
                    seen.add(y)
                    todo.append(y)
        if len(seen) >= k:
            print(i + 1)
            return
    print(-1)


main()
