import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, t = data[:4]
    gates = data[4:4 + s]
    links = [data[4 + s + 4 * i:8 + s + 4 * i] for i in range(m)]
    cuts = sorted({1, t + 1} | {x[2] for x in links} | {x[3] + 1 for x in links})
    total = [0] * (n + 1)
    for a, b in zip(cuts, cuts[1:]):
        up = list(range(n + 1))
        def find(x):
            while up[x] != x:
                up[x] = up[up[x]]
                x = up[x]
            return x
        for u, v, l, r in links:
            if l <= a and r + 1 >= b:
                up[find(u)] = find(v)
        home = {find(g) for g in gates}
        for x in range(1, n + 1):
            if find(x) in home:
                total[x] += b - a
    print(*total[1:])


main()
