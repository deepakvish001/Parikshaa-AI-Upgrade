import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, k = data[:3]
    near = [[] for _ in range(n + 1)]
    total = 0

    def spread():
        group, value = [0] * (n + 1), [0] * (n + 1)
        for s in range(1, n + 1):
            if group[s]:
                continue
            group[s] = s
            todo = [s]
            while todo:
                x = todo.pop()
                for y, d in near[x]:
                    if not group[y]:
                        group[y] = s
                        value[y] = value[x] + d
                        todo.append(y)
        return group, value

    for i in range(q):
        a, b, d = data[3 + 3 * i: 6 + 3 * i]
        group, value = spread()
        if group[a] == group[b] and value[a] - value[b] != d:
            print(-1)
            continue
        near[a].append((b, -d))
        near[b].append((a, d))
        group, value = spread()
        total = 0
        for x in range(1, n + 1):
            for y in range(x + 1, n + 1):
                if group[x] == group[y] and abs(value[x] - value[y]) == k:
                    total += 1
        print(total)


main()
