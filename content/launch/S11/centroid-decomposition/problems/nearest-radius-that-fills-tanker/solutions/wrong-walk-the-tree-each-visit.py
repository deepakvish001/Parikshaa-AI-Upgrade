import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    a = [0] + d[2:n + 2]
    adj = [[] for _ in range(n + 1)]
    at = n + 2
    for _ in range(n - 1):
        x, y = d[at], d[at + 1]
        at += 2
        adj[x].append(y)
        adj[y].append(x)
    for _ in range(q):
        s, need = d[at], d[at + 1]
        at += 2
        layer = [(s, 0)]
        water = 0
        reach = 0
        answer = -1
        while layer:
            water += sum(a[x] for x, parent in layer)
            if water >= need:
                answer = reach
                break
            layer = [(y, x) for x, parent in layer for y in adj[x] if y != parent]
            reach += 1
        print(answer)


main()
