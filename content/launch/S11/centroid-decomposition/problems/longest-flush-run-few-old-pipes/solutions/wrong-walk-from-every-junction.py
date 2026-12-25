import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    adj = [[] for _ in range(n + 1)]
    for i in range(2, len(d), 4):
        a, b, w, o = d[i:i + 4]
        adj[a].append((b, w, o))
        adj[b].append((a, w, o))
    best = 0
    for s in range(1, n + 1):
        stack = [(s, 0, 0, 0)]
        while stack:
            x, parent, total, bad = stack.pop()
            if total > best:
                best = total
            for y, w, o in adj[x]:
                if y != parent and bad + o <= k:
                    stack.append((y, x, total + w, bad + o))
    print(best)


main()
