import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    cost = data[1:1 + n]
    need = data[1 + n:1 + 2 * n]
    up = data[1 + 2 * n:]
    near = [[i] for i in range(n)]
    for v in range(1, n):
        p = up[v - 1] - 1
        near[p].append(v)
        near[v].append(p)
    best = sum(cost)
    for mask in range(1 << n):
        if all(not need[i] or any(mask >> u & 1 for u in near[i]) for i in range(n)):
            best = min(best, sum(cost[i] for i in range(n) if mask >> i & 1))
    print(best)


main()
