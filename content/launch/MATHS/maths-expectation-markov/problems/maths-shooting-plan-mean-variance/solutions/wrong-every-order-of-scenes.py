import sys


P = 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    t = [0] + data[2:2 + n]
    out = [[] for _ in range(n + 1)]
    total = [0] * (n + 1)
    for i in range(m):
        a, b, w = data[2 + n + 3 * i:5 + n + 3 * i]
        out[a].append((b, w))
        total[a] += w
    first = second = 0

    def walk(v, chance, minutes):
        nonlocal first, second
        minutes += t[v]
        if v == n:
            first = (first + chance * minutes) % P
            second = (second + chance * minutes * minutes) % P
            return
        for b, w in out[v]:
            walk(b, chance * w * pow(total[v], P - 2, P) % P, minutes)

    sys.setrecursionlimit(10000)
    walk(1, 1, 0)
    print(first, (second - first * first) % P)


main()
