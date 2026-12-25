import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    jetty = [0] + data[1:1 + n]
    near = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        p = data[1 + n + v - 2]
        w = data[1 + n + (n - 1) + v - 2]
        near[p].append((v, w))
        near[v].append((p, w))
    best = 0
    for start in range(1, n + 1):
        if not jetty[start]:
            continue
        stack = [(start, 0, 0)]
        while stack:
            v, came, far = stack.pop()
            if jetty[v]:
                best = max(best, far)
            for u, w in near[v]:
                if u != came:
                    stack.append((u, v, far + w))
    print(best)


main()
