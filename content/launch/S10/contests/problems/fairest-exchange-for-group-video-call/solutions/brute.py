import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n = next(data)
    near = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        p, w = next(data), next(data)
        near[p].append((i, w))
        near[i].append((p, w))
    for _ in range(next(data)):
        worst = [0] * (n + 1)
        for _ in range(next(data)):
            start = next(data)
            stack = [(start, 0, 0)]
            while stack:
                v, came, far = stack.pop()
                if far > worst[v]:
                    worst[v] = far
                for u, w in near[v]:
                    if u != came:
                        stack.append((u, v, far + w))
        delay, host = min((worst[v], v) for v in range(1, n + 1))
        print(host, delay)


main()
