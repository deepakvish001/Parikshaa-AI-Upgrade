import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    near = [[] for _ in range(n + 1)]
    for u, v, w in zip(data[2::3], data[3::3], data[4::3]):
        near[u].append((v, w))
        near[v].append((u, w))
    total = 0
    for start in range(1, n + 1):
        on_route = [False] * (n + 1)
        todo = [(start, 0, False)]
        while todo:
            v, length, leaving = todo.pop()
            if leaving:
                on_route[v] = False
                continue
            if on_route[v]:
                continue
            on_route[v] = True
            if v > start:
                total += length * length
            todo.append((v, 0, True))
            for x, w in near[v]:
                if not on_route[x]:
                    todo.append((x, length + w, False))
    print(total % 998244353)


main()
