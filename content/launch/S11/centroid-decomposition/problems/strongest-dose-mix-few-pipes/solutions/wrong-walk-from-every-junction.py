import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    adj = [[] for _ in range(n + 1)]
    for i in range(2, len(d), 3):
        a, b, c = d[i:i + 3]
        adj[a].append((b, c))
        adj[b].append((a, c))
    best = 0
    for s in range(1, n + 1):
        stack = [(s, 0, 0, 0)]
        while stack:
            x, parent, mix, used = stack.pop()
            if mix > best:
                best = mix
            if used < k:
                for y, c in adj[x]:
                    if y != parent:
                        stack.append((y, x, mix ^ c, used + 1))
    print(best)


main()
