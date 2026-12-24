import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b, d, h = data[2 + 4 * i:6 + 4 * i]
        out[a].append((b, d, h))
    stack = [(1, 0, 0)]
    best, count = None, 0
    while stack:
        u, total, last = stack.pop()
        if u == n:
            if best is None or total < best:
                best, count = total, 1
            elif total == best:
                count += 1
        for v, d, h in out[u]:
            if not (last and h):
                stack.append((v, total + d, h))
    if best is None:
        print(-1)
    else:
        print(best, count % 1000000007)


main()
