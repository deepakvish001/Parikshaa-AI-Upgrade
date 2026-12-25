import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    gain = [0] + data[n + 1:2 * n + 1]
    lo, hi = [0] * (n + 1), [n] * (n + 1)
    for j in range(2 * n + 1, 2 * n + 1 + 3 * m, 3):
        lo[data[j]], hi[data[j]] = data[j + 1], data[j + 2]
    if n > 2000:
        print(0)
        return
    count = [0] * (n + 1)
    sent = [False] * (n + 1)

    def try_send(v):
        path = []
        while v:
            path.append(v)
            v = parent[v]
        if any(count[x] >= hi[x] for x in path):
            return False
        for x in path:
            count[x] += 1
        sent[path[0]] = True
        return True

    order = sorted(range(1, n + 1), key=lambda v: -gain[v])
    for v in order:
        if gain[v] > 0:
            try_send(v)
    for v in range(n, 0, -1):
        for x in order:
            if count[v] >= lo[v]:
                break
            up = x
            while up > v:
                up = parent[up]
            if up == v and not sent[x]:
                try_send(x)
        if count[v] < lo[v]:
            print("IMPOSSIBLE")
            return
    print(sum(gain[v] for v in range(1, n + 1) if sent[v]))


main()
