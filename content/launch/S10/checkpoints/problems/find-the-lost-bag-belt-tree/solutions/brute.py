import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    weight = data[1:n + 1]
    check = data[n + 1:2 * n + 1]
    kids = [[] for _ in range(n)]
    for i in range(1, n):
        kids[data[2 * n + i] - 1].append((i, data[3 * n + i - 1]))

    def solve(v):
        parts = [(length, solve(c)) for c, length in kids[v]]
        best = None
        for order in itertools.permutations(parts):
            now = check[v]
            cost = weight[v] * check[v]
            for length, (total, heavy, duration) in order:
                cost += heavy * (now + length) + total
                now += 2 * length + duration
            if best is None or cost < best:
                best = cost
        spent = check[v] + sum(2 * length + part[2] for length, part in parts)
        mass = weight[v] + sum(part[1] for length, part in parts)
        return best, mass, spent

    print(solve(0)[0])


main()
