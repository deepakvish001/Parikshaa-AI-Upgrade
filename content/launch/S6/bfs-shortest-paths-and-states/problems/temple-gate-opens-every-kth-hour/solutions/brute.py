import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b = data[3 + 2 * i], data[4 + 2 * i]
        adj[a].append(b)
        adj[b].append(a)
    here = {1}
    for hour in range(n * k + 1):
        if hour % k == 0 and n in here:
            print(hour)
            return
        here = {v for u in here for v in adj[u]}
    print(-1)


main()
