import sys


def jump(nxt, start, steps):
    seen = {}
    path = []
    at = start
    while at not in seen and len(path) <= steps:
        seen[at] = len(path)
        path.append(at)
        at = nxt[at]
    if steps < len(path):
        return path[steps]
    first = seen[at]
    return path[first + (steps - first) % (len(path) - first)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    nxt = [0] + data[2 : n + 2]
    for i in range(q):
        a, b, d = data[n + 2 + 3 * i : n + 5 + 3 * i]
        u = jump(nxt, a, d)
        v = b
        answer = -1
        for extra in range(2 * n + 1):
            if u == v:
                answer = d + extra
                break
            u = nxt[u]
            v = nxt[v]
        print(answer)


main()
