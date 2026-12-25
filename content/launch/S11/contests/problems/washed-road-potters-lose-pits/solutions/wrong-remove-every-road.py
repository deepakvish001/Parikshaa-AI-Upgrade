import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a = data[2:2 + n]
    b = data[2 + n:2 + 2 * n]
    e = data[2 + 2 * n:]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = e[2 * i], e[2 * i + 1]
        near[u].append((v, i))
        near[v].append((u, i))
    best, road = 0, 0
    for gone in range(m):
        seen = {1}
        todo = [1]
        while todo:
            x = todo.pop()
            for y, i in near[x]:
                if i != gone and y not in seen:
                    seen.add(y)
                    todo.append(y)
        p = sum(a[x - 1] for x in seen)
        q = sum(b[x - 1] for x in seen)
        lost = p * (sum(b) - q) + (sum(a) - p) * q
        if lost > best:
            best, road = lost, gone + 1
    print(best, road)


main()
