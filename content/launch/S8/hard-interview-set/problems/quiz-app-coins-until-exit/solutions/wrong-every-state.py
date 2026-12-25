import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, f = d[:3]
    coin = d[3:3 + n]
    finish = set(d[3 + n:3 + n + f])
    rest = d[3 + n + f:]
    g = [[] for _ in range(n + 1)]
    for i in range(m):
        g[rest[2 * i]].append(rest[2 * i + 1])
    seen = {(1, 1)}
    stack = [(1, 1)]
    best = -1
    while stack:
        x, mask = stack.pop()
        if x in finish:
            best = max(best, sum(coin[i] for i in range(n) if mask >> i & 1))
        for y in g[x]:
            state = (y, mask | 1 << (y - 1))
            if state not in seen:
                seen.add(state)
                stack.append(state)
    print(best)


main()
