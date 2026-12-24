import sys


def diesel_sum(n, channels):
    mod = 1000000007
    out = [[] for _ in range(n + 1)]
    for u, v, w in channels:
        out[u].append((v, w))
    routes = [0] * (n + 1)
    lengths = [0] * (n + 1)
    squares = [0] * (n + 1)
    routes[1] = 1
    for u in range(1, n):
        c, s, q = routes[u], lengths[u], squares[u]
        for v, w in out[u]:
            routes[v] = (routes[v] + c) % mod
            lengths[v] = (lengths[v] + s + w * c) % mod
            squares[v] = (squares[v] + q + 2 * w * s + w * w * c) % mod  # viz: ch
    return squares[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(diesel_sum(n, zip(data[2::3], data[3::3], data[4::3])))


main()
