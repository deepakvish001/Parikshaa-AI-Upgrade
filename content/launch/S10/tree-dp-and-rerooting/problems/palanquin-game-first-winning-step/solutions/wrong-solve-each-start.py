import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    adj = [[] for _ in range(n + 1)]
    for a, b in zip(data[1::2], data[2::2]):
        adj[a].append(b)
        adj[b].append(a)
    answer = []
    for start in range(1, n + 1):
        parent = [0] * (n + 1)
        order = [start]
        for x in order:
            for y in adj[x]:
                if y != parent[x]:
                    parent[y] = x
                    order.append(y)
        wins = [False] * (n + 1)
        for x in reversed(order[1:]):
            if not wins[x]:
                wins[parent[x]] = True
        good = [y for y in adj[start] if not wins[y]]
        answer.append(min(good) if good else 0)
    print(*answer)


main()
