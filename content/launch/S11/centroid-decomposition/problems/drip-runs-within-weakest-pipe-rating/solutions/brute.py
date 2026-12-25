import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    adj = [[] for _ in range(n + 1)]
    for i in range(1, len(d), 4):
        a, b, f, r = d[i:i + 4]
        adj[a].append((b, f, r))
        adj[b].append((a, f, r))
    ans = 0
    for s in range(1, n + 1):
        stack = [(s, 0, 0, 10**10)]
        while stack:
            x, parent, total, low = stack.pop()
            if x > s and total <= low:
                ans += 1
            for y, f, r in adj[x]:
                if y != parent:
                    stack.append((y, x, total + f, min(low, r)))
    print(ans)


main()
