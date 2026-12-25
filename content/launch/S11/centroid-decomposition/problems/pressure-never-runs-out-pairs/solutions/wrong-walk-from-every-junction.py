import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, s = d[0], d[1]
    adj = [[] for _ in range(n + 1)]
    for i in range(2, len(d), 3):
        a, b, w = d[i:i + 3]
        adj[a].append((b, w))
        adj[b].append((a, w))
    ans = 0
    for start in range(1, n + 1):
        stack = [(start, 0, s)]
        while stack:
            x, parent, now = stack.pop()
            for y, w in adj[x]:
                if y != parent and now + w >= 0:
                    ans += 1
                    stack.append((y, x, now + w))
    print(ans)


main()
