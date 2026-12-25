import sys


def min_waiting(n, t, w, p):
    T = [0] + t
    W = [0] + w
    head = list(range(n + 1))

    def find(x):
        while head[x] != x:
            head[x] = head[head[x]]
            x = head[x]
        return x

    loss = sum(a * b for a, b in zip(t, w))
    heap = [(-W[i] / T[i], i, T[i]) for i in range(1, n + 1)]
    alive = list(range(1, n + 1))
    while alive:
        v = alive[0]
        for x in alive:
            if W[x] * T[v] > W[v] * T[x]:
                v = x
        alive.remove(v)
        u = find(p[v - 1])
        loss += T[u] * W[v]  # viz: glue
        head[v] = u
        T[u] += T[v]
        W[u] += W[v]
        _ = u
    return loss


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(min_waiting(n, data[1::3], data[2::3], data[3::3]))


from heapq import heapify, heappush, heappop
main()
