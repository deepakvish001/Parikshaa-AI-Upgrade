import sys


def count_routes(n, a, b):
    # trail i goes from a[i] to b[i], with a[i] < b[i]. Return the routes from 1 to n mod 1000000007.
    out = [[] for _ in range(n + 1)]
    for u, v in zip(a, b):
        out[u].append(v)
    ways = [0] * (n + 1)
    ways[1] = 1
    for u in range(1, n + 1):
        for v in out[u]:
            ways[v] = (ways[v] + ways[u]) % 1000000007  # viz: push
    return ways[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a = data[2:2 + 2 * m:2]
    b = data[3:3 + 2 * m:2]
    print(count_routes(n, a, b))


main()
