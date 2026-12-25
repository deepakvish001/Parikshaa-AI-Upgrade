import sys


def parts(n, roads, skip):
    near = [[] for _ in range(n)]
    for i, (u, v) in enumerate(roads):
        if i != skip:
            near[u - 1].append(v - 1)
            near[v - 1].append(u - 1)
    seen = [False] * n
    seen[0] = True
    stack = [0]
    while stack:
        a = stack.pop()
        for b in near[a]:
            if not seen[b]:
                seen[b] = True
                stack.append(b)
    s = sum(seen)
    return s * (n - s)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    best, ways = None, 0
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            more = roads + [(a, b)]
            risk = 0
            for skip in range(len(more)):
                risk += parts(n, more, skip)
            if best is None or risk < best:
                best, ways = risk, 1
            elif risk == best:
                ways += 1
    print(best, ways)


main()
