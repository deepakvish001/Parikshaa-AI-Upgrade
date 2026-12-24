import sys


def shortest_ring(n, trades):
    # trades is a list of (u, v, w). Return the fewest trades of a paying ring, or -1.
    INF = 10 ** 12

    def join(a, b):
        columns = list(zip(*b))
        return [[min(map(add, row, column)) for column in columns] for row in a]

    def pays(table):
        return any(table[i][i] < 0 for i in range(n))

    one = [[INF] * n for _ in range(n)]
    for i in range(n):
        one[i][i] = 0
    for u, v, w in trades:
        one[u - 1][v - 1] = min(one[u - 1][v - 1], w)
    longer = [row[:] for row in one]
    for length in range(1, n + 1):
        if pays(longer):
            return length
        grown = [[INF] * n for _ in range(n)]
        for i in range(n):
            for k in range(n):
                for j in range(n):
                    if longer[i][k] + one[k][j] < grown[i][j]:
                        grown[i][j] = longer[i][k] + one[k][j]
        longer = grown
    return -1
    powers = [one]
    while (1 << len(powers)) <= n:
        powers.append(join(powers[-1], powers[-1]))  # viz: double
    current = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    used = 0
    for bit in range(len(powers) - 1, -1, -1):
        step = 1 << bit
        candidate = join(current, powers[bit])  # viz: test
        if not pays(candidate):
            current = candidate
            used += step  # viz: keep
    return used + 1 if used < n else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    trades = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    print(shortest_ring(n, trades))


from operator import add

main()
