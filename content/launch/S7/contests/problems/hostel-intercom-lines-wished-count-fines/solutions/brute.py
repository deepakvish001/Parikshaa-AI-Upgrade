import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    want = data[1:n + 1]
    fine = data[n + 1:2 * n + 1]
    rest = data[2 * n + 1:]
    edges = [(rest[i] - 1, rest[i + 1] - 1, rest[i + 2]) for i in range(0, len(rest), 3)]
    best = None
    for mask in range(1 << (n - 1)):
        degree = [0] * n
        money = 0
        for j, (u, v, w) in enumerate(edges):
            if mask >> j & 1:
                degree[u] += 1
                degree[v] += 1
                money += w
        money += sum(f * abs(have - need) for f, have, need in zip(fine, degree, want))
        if best is None or money < best:
            best = money
    print(best)


main()
