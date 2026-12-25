import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    near = [[] for _ in range(n + 1)]

    def lay():
        u, v = next(data), next(data)
        near[u].append(v)
        near[v].append(u)

    for _ in range(n - 1):
        lay()
    for _ in range(q):
        lay()
        count = 0
        for off in range(1, n + 1):
            start = 2 if off == 1 else 1
            seen = {off, start}
            todo = [start]
            while todo:
                for y in near[todo.pop()]:
                    if y not in seen:
                        seen.add(y)
                        todo.append(y)
            count += len(seen) < n
        print(count)


main()
