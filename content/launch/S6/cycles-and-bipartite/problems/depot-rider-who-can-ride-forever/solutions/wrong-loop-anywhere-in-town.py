import sys


def can_ride_forever(n, lanes):
    adj = [[] for _ in range(n + 1)]
    for u, v in lanes:
        adj[u].append(v)
    color = [0] * (n + 1)
    used = [0] * (n + 1)
    for start in range(1, n + 1):
        if color[start]:
            continue
        color[start] = 1
        stack = [start]
        while stack:
            u = stack[-1]
            if used[u] < len(adj[u]):
                v = adj[u][used[u]]
                used[u] += 1
                if color[v] == 1:
                    return True
                if color[v] == 0:
                    color[v] = 1
                    stack.append(v)
            else:
                color[u] = 2
                stack.pop()
    return False


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    lanes = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print("FOREVER" if can_ride_forever(n, lanes) else "ENDS")


main()
