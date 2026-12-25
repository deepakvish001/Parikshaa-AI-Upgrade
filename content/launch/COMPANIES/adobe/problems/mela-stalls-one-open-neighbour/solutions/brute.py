import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    worth = data[1:n + 1]
    rest = data[n + 1:]
    lanes = [(rest[i] - 1, rest[i + 1] - 1, rest[i + 2]) for i in range(0, len(rest), 3)]
    best = 0
    for mask in range(1 << n):
        near = [0] * n
        total = sum(worth[i] for i in range(n) if mask >> i & 1)
        for u, v, c in lanes:
            if mask >> u & 1 and mask >> v & 1:
                near[u] += 1
                near[v] += 1
                total -= c
        if max(near) <= 1:
            best = max(best, total)
    print(best)


main()
