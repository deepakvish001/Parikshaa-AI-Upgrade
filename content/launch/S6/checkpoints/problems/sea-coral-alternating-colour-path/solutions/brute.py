import sys


def main():
    d = sys.stdin.read().split()
    n = int(d[0])
    col = d[1]
    adj = [[] for _ in range(n)]
    for i in range(1, n):
        p = int(d[1 + i]) - 1
        if col[p] != col[i]:
            adj[p].append(i)
            adj[i].append(p)
    best = 0
    for s in range(n):
        stack = [(s, -1, 1)]
        while stack:
            x, par, length = stack.pop()
            best = max(best, length)
            for y in adj[x]:
                if y != par:
                    stack.append((y, x, length + 1))
    print(best)


main()
