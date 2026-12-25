import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, fee = d[0], d[1]
    crates = d[2:2 + n]
    staff = d[2 + n:2 + 2 * n]
    par = d[2 + 2 * n:1 + 3 * n]
    road = d[1 + 3 * n:4 * n]
    p, q = 0, 1
    for i in range(n):
        options = [(crates[i], fee + staff[i])]
        if i:
            u = par[i - 1] - 1
            options.append((crates[i] + crates[u], fee + staff[i] + staff[u] + road[i - 1]))
        for a, b in options:
            if a * q > p * b:
                p, q = a, b
    x, y = p, q
    while y:
        x, y = y, x % y
    print(p // x, q // x)


main()
