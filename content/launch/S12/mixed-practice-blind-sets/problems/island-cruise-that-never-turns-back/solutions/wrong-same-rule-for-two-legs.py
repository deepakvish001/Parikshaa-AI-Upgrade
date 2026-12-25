import sys
from operator import mul

MOD = 1000000007


def count_cruises(n, m, s, t, k, lanes):
    # lanes is a list of (a, b) pairs, islands are 1..n. Return the count modulo 10^9 + 7.
    table = [[0] * n for _ in range(n)]
    for a, b in lanes:
        table[a - 1][b - 1] = table[b - 1][a - 1] = 1
    s, t = s - 1, t - 1
    degree = [sum(row) for row in table]
    zero = [int(i == t) for i in range(n)]
    if k == 0:
        return zero[s]
    one = [table[i][t] for i in range(n)]
    if k == 1:
        return one[s]
    two = [(sum(map(mul, table[i], one)) - (degree[t] - 1) * zero[i]) % MOD for i in range(n)]
    if k == 2:
        return two[s]
    size = 2 * n
    step = [table[i] + [(1 - degree[i]) % MOD if j == i else 0 for j in range(n)] for i in range(n)]
    step += [[int(j == i) for j in range(size)] for i in range(n)]
    state = two + one
    left = k - 2
    while left:
        if left & 1:
            state = [sum(map(mul, row, state)) % MOD for row in step]
        left >>= 1  # viz: bit
        if left:
            columns = list(zip(*step))
            step = [[sum(map(mul, row, column)) % MOD for column in columns] for row in step]
    return state[s]


def main():
    data = sys.stdin.read().split()
    n, m, s, t, k = [int(x) for x in data[:5]]
    lanes = [(int(data[5 + 2 * i]), int(data[6 + 2 * i])) for i in range(m)]
    print(count_cruises(n, m, s, t, k, lanes))


main()
