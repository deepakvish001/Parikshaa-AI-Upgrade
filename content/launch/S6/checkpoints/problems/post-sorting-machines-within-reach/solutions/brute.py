import sys


def main():
    data = sys.stdin.read().split()
    n, r = int(data[0]), int(data[1])
    up = [int(x) for x in data[2:n + 1]]
    busy, has = data[n + 1], data[n + 2]
    far = 10**9
    dist = [[0 if i == j else far for j in range(n)] for i in range(n)]
    for i, p in enumerate(up, 1):
        dist[i][p - 1] = dist[p - 1][i] = 1
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    old = [i for i in range(n) if has[i] == "1"]
    for size in range(n + 1):
        for new in itertools.combinations(range(n), size):
            machines = old + list(new)
            if all(any(dist[i][j] <= r for j in machines) for i in range(n) if busy[i] == "1"):
                print(size)
                return


import itertools

main()
