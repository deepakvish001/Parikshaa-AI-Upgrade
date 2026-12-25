import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    s = [0] + [int(x) for x in data[2:n + 2]]
    out = [[] for _ in range(n + 1)]
    for k in range(m):
        u, v = int(data[n + 2 + 2 * k]), int(data[n + 3 + 2 * k])
        out[u].append(v)
    best = -1
    stack = [(1, [s[1]])]
    while stack:
        at, seen = stack.pop()
        if at == n:
            best = max(best, sorted(seen)[(len(seen) - 1) // 2])
        for to in out[at]:
            stack.append((to, seen + [s[to]]))
    print(best)


main()
