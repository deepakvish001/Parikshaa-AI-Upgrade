import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:n + 1]]
    q = [int(x) for x in data[n + 1:2 * n + 1]]
    near = [[] for _ in range(n)]
    for i in range(n - 1):
        u, v = int(data[2 * n + 1 + 2 * i]) - 1, int(data[2 * n + 2 + 2 * i]) - 1
        near[u].append(v)
        near[v].append(u)
    reach = []
    for a in range(n):
        one = {a} | set(near[a])
        two = set(one)
        for b in near[a]:
            two |= set(near[b])
        reach.append((one, two))
    best = [None]

    def go(i, cost, heard):
        if i == n:
            if len(heard) == n and (best[0] is None or cost < best[0]):
                best[0] = cost
            return
        go(i + 1, cost, heard)
        go(i + 1, cost + p[i], heard | reach[i][0])
        go(i + 1, cost + q[i], heard | reach[i][1])

    go(0, 0, set())
    print(best[0])


main()
