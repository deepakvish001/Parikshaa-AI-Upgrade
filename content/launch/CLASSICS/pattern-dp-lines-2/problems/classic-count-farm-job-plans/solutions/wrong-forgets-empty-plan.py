import sys


def count_plans(n, g, p, needs, earns):
    mod = 1000000007
    ways = [[0] * (p + 1) for _ in range(g + 1)]
    ways[0][0] = 1
    for k in range(n):
        need, earn = needs[k], earns[k]
        for w in range(g, need - 1, -1):
            old, new = ways[w - need], ways[w]  # viz: take
            for q in range(p + 1):
                t = q + earn if q + earn < p else p
                new[t] = (new[t] + old[q]) % mod
    return (sum(row[p] for row in ways) - (p == 0)) % mod


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, g, p = data[:3]
    print(count_plans(n, g, p, data[3:3 + n], data[3 + n:3 + 2 * n]))


main()
