import sys


def winter_survivors(n, g, u, v, need):
    # g[i-1] is the grain of nest i. Return (surviving colonies, nests in them).
    trail = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        trail[a].append(b)
        trail[b].append(a)
    seen = [0] * (n + 1)
    alive = nests = 0
    for start in range(1, n + 1):
        if seen[start]:
            continue
        seen[start] = 1
        stack = [start]
        grain = size = 0
        while stack:
            x = stack.pop()
            grain += g[x - 1]  # viz: add
            size += 1
            for y in trail[x]:
                if not seen[y]:
                    seen[y] = 1
                    stack.append(y)
        if grain >= need * size:
            alive += 1
            nests += size
    return alive, nests


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, need = data[0], data[2]
    g = data[3:3 + n]
    print(*winter_survivors(n, g, data[3 + n::2], data[4 + n::2], need))


main()
