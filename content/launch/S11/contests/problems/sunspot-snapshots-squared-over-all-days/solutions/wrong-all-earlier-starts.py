import sys


def snapshot_cost(n, L, p):
    # Sum of K*K over all 2^n sets, modulo 998244353.
    M = 998244353
    p = sorted(p)
    power = [1] * (n + 1)
    for i in range(1, n + 1):
        power[i] = power[i - 1] * 2 % M
    ways = [0] * n
    order = [0] * n
    after = [0] * n
    end = 0
    for i in range(n):
        while end < n and p[end] <= p[i] + L:
            end += 1
        after[i] = end
    j = open_ways = open_order = total = 0
    for i in range(n):
        open_ways = open_order = 0
        for j in range(i):
            if p[j] + L < p[i]:
                free = power[after[j] - j - 1]
                open_ways = (open_ways + ways[j] * free) % M
                open_order = (open_order + (order[j] + ways[j]) * free) % M
        ways[i] = (1 + open_ways) % M
        order[i] = (1 + open_order) % M
        total = (total + (2 * order[i] - ways[i]) * power[n - 1 - i]) % M  # viz: start
    return total


def main():
    data = sys.stdin.read().split()
    n, L = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:]]
    print(snapshot_cost(n, L, p))


main()
