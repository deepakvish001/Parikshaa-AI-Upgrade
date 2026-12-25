import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    boss = [0, 0] + data[1:n]
    make, need, lane = data[n:2 * n], data[2 * n:3 * n], data[3 * n:4 * n]
    rest = [[0] for _ in range(n + 1)]
    total = [0] * (n + 1)
    f = [0]
    for v in range(n, 0, -1):
        g = rest[v]
        total[v] += make[v - 1]
        f = [x + need[v - 1] + lane[v - 1] * k for k, x in enumerate(g)] + [total[v]]
        rest[v] = None
        if v > 1:
            b = boss[v]
            total[b] += total[v]
            up = rest[b]
            out = [10 ** 18] * (len(up) + len(f) - 1)
            for i, x in enumerate(up):
                for j, y in enumerate(f, i):
                    if x + y < out[j]:
                        out[j] = x + y
            rest[b] = out
    print(min(f))


main()
