import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    b = data[2:2 + n]
    pipes = [data[2 + n + 3 * i:5 + n + 3 * i] for i in range(m)]
    best = sum(b)
    for mask in range(1 << m):
        group = list(range(n))
        cost = 0
        for i in range(m):
            if mask >> i & 1:
                u, v, c = pipes[i]
                cost += c
                a, z = group[u - 1], group[v - 1]
                group = [a if g == z else g for g in group]
        cheap = {}
        for i in range(n):
            cheap[group[i]] = min(cheap.get(group[i], b[i]), b[i])
        best = min(best, cost + sum(cheap.values()))
    print(best)


main()
