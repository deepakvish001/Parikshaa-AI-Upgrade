import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    r = [0] + data[1:n + 1]
    near = [[] for _ in range(n + 1)]
    for i in range(n + 1, len(data), 2):
        a, b = data[i], data[i + 1]
        near[a].append(b)
        near[b].append(a)
    pairs = 0
    for u in range(1, n + 1):
        stack = [(u, 0, 0)]
        while stack:
            v, came, d = stack.pop()
            if v > u and d <= r[v]:
                pairs += 1
            if d < r[u]:
                for to in near[v]:
                    if to != came:
                        stack.append((to, v, d + 1))
    print(pairs)


main()
