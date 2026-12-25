import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    w = data[1:n + 1]
    near = [[] for _ in range(n)]
    for k in range(n - 1):
        u, v = data[n + 1 + 2 * k] - 1, data[n + 2 + 2 * k] - 1
        near[u].append(v)
        near[v].append(u)
    count = 0
    for start in range(n):
        stack = [(start, -1, w[start], w[start])]
        while stack:
            v, parent, total, most = stack.pop()
            if v > start and total - most > most:
                count += 1
            for x in near[v]:
                if x != parent:
                    stack.append((x, v, total + w[x], max(most, w[x])))
    print(count)


main()
