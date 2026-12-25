import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, bits, fare = data[:4]
    price = data[4:4 + bits]
    need = data[4 + bits:4 + bits + n]
    adj = [[] for _ in range(n)]
    at = 4 + bits + n
    for i in range(m):
        u, v, w = data[at + 3 * i:at + 3 * i + 3]
        adj[u - 1].append((v - 1, w))
        adj[v - 1].append((u - 1, w))
    far = [None] * n
    far[0] = 0
    done = [False] * n
    while True:
        u = -1
        for v in range(n):
            if not done[v] and far[v] is not None and (u < 0 or far[v] < far[u]):
                u = v
        if u == n - 1:
            break
        done[u] = True
        steps = list(adj[u])
        for v in range(n):
            cost = fare
            for b in range(bits):
                if need[v] >> b & 1 and not need[u] >> b & 1:
                    cost += price[b]
            steps.append((v, cost))
        for v, w in steps:
            if far[v] is None or far[u] + w < far[v]:
                far[v] = far[u] + w
    print(far[n - 1])


main()
